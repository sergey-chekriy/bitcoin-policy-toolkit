import type { PolicyProfile } from './types.js';

export const POLICY_PROFILES = {
  bitcoinCoreDefault: {
    dustThresholdSat: 546,
    minRelayFeeSatPerKvB: 1000,
    incrementalRelayFeeSatPerKvB: 1000,
    maxStandardTxWeight: 400_000,
    maxPackageCount: 25,
    maxPackageWeight: 404_000,
    maxAncestors: 25,
    maxDescendants: 25
  }
} satisfies Record<string, PolicyProfile>;
