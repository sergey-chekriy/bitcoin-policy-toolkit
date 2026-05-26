import { issue } from './issue.js';
import { analyzeTransaction, normalizeTxInput } from './tx.js';
import { POLICY_PROFILES } from './profiles.js';
import type { AnalysisReport, PackageInput, PolicyIssue, PolicyProfile } from './types.js';

export const analyzePackage = (
  input: PackageInput,
  profile: PolicyProfile = POLICY_PROFILES.bitcoinCoreDefault
): AnalysisReport => {
  const txs = input.transactions.map(normalizeTxInput), issues: PolicyIssue[] = [];
  const reports = txs.map(tx => analyzeTransaction(tx, profile));
  const weight = txs.reduce((sum, tx) => sum + (tx.weight ?? 0), 0);
  const feeSat = txs.reduce((sum, tx) => sum + (tx.feeSat ?? 0), 0);
  const vsize = txs.reduce((sum, tx) => sum + (tx.vsize ?? 0), 0);

  issues.push(...reports.flatMap(x => x.issues));
  if (txs.length > profile.maxPackageCount) {
    issues.push(issue('package.count.too_high', 'error', 'Package has too many transactions',
      `${txs.length} transactions exceeds configured limit ${profile.maxPackageCount}.`));
  }
  if (weight > profile.maxPackageWeight) {
    issues.push(issue('package.weight.too_high', 'error', 'Package weight exceeds configured limit',
      `Package weight ${weight} exceeds ${profile.maxPackageWeight}.`));
  }

  return {
    ok: !issues.some(x => x.severity === 'error'),
    target: 'package',
    summary: { transactions: txs.length, packageFeeSat: feeSat, packageVsize: vsize, packageFeeRateSatVb: vsize ? feeSat / vsize : undefined, packageWeight: weight },
    issues
  };
};
