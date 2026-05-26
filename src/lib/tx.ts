import { Transaction } from '@scure/btc-signer';
import { issue } from './issue.js';
import { POLICY_PROFILES } from './profiles.js';
import type { AnalysisReport, PolicyIssue, PolicyProfile, TxAnalysisInput } from './types.js';

const bytesFromHex = (hex: string) => Buffer.from(hex.replace(/^0x/, ''), 'hex');
const feeRateSatVb = (feeSat?: number, vsize?: number) => feeSat && vsize ? feeSat / vsize : undefined;

export const parseRawTx = (rawTx: string): Partial<TxAnalysisInput> => {
  const tx = Transaction.fromRaw(bytesFromHex(rawTx), { allowUnknownOutputs: true });
  return {
    rawTx,
    inputCount: tx.inputsLength,
    outputCount: tx.outputsLength,
    weight: Math.ceil(bytesFromHex(rawTx).length * 4),
    vsize: Math.ceil(bytesFromHex(rawTx).length),
    outputValuesSat: Array.from({ length: tx.outputsLength }, (_, i) => Number(tx.getOutput(i).amount))
  };
};

export const normalizeTxInput = (input: TxAnalysisInput): TxAnalysisInput =>
  input.rawTx ? { ...parseRawTx(input.rawTx), ...input } : input;

export const analyzeTransaction = (
  input: TxAnalysisInput,
  profile: PolicyProfile = POLICY_PROFILES.bitcoinCoreDefault
): AnalysisReport => {
  const tx = normalizeTxInput(input), issues: PolicyIssue[] = [];
  const rate = feeRateSatVb(tx.feeSat, tx.vsize);

  if (tx.weight && tx.weight > profile.maxStandardTxWeight) {
    issues.push(issue('tx.weight.too_high', 'error', 'Transaction weight exceeds standard limit',
      `Weight ${tx.weight} is above ${profile.maxStandardTxWeight}.`,
      'Split the payment or reduce inputs/outputs.'));
  }

  if (rate !== undefined && rate < profile.minRelayFeeSatPerKvB / 1000) {
    issues.push(issue('fee.min_relay.too_low', 'error', 'Fee rate is below minimum relay fee',
      `Fee rate is ${rate.toFixed(2)} sat/vB.`, 'Increase fee rate before broadcast.'));
  }

  for (const [index, value] of (tx.outputValuesSat ?? []).entries()) {
    if (value > 0 && value < profile.dustThresholdSat) {
      issues.push(issue('output.dust', 'error', 'Output is probably dust',
        `Output ${index} is ${value} sat, below configured dust threshold ${profile.dustThresholdSat} sat.`,
        'Remove the output, increase it, or make it provably unspendable if intended.'));
    }
  }

  if (tx.signalsRbf === false) {
    issues.push(issue('rbf.not_signaled', 'warning', 'Transaction does not signal opt-in RBF',
      'Fee bumping may be harder if the transaction becomes stuck.',
      'Use replaceable sequences when wallet policy allows it.'));
  }

  return {
    ok: !issues.some(x => x.severity === 'error'),
    target: 'transaction',
    summary: { feeRateSatVb: rate, weight: tx.weight, vsize: tx.vsize, inputs: tx.inputCount, outputs: tx.outputCount },
    issues
  };
};
