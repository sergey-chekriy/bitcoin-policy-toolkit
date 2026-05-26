export type Severity = 'info' | 'warning' | 'error';

export type PolicyIssue = {
  code: string;
  severity: Severity;
  title: string;
  details: string;
  recommendation?: string | undefined;
};

export type TxAnalysisInput = {
  rawTx?: string | undefined;
  psbt?: string | undefined;
  weight?: number | undefined;
  vsize?: number | undefined;
  feeSat?: number | undefined;
  outputValuesSat?: number[] | undefined;
  inputValuesSat?: number[] | undefined;
  inputCount?: number | undefined;
  outputCount?: number | undefined;
  hasWitness?: boolean | undefined;
  signalsRbf?: boolean | undefined;
};

export type PackageInput = { transactions: TxAnalysisInput[] };

export type PolicyProfile = {
  dustThresholdSat: number;
  minRelayFeeSatPerKvB: number;
  incrementalRelayFeeSatPerKvB: number;
  maxStandardTxWeight: number;
  maxPackageCount: number;
  maxPackageWeight: number;
  maxAncestors: number;
  maxDescendants: number;
};

export type AnalysisReport = {
  ok: boolean;
  target: 'transaction' | 'package';
  summary: Record<string, unknown>;
  issues: PolicyIssue[];
};