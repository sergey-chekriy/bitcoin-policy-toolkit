import { describe, expect, it } from 'vitest';
import { analyzePackage, analyzeTransaction } from '../src/lib/index.js';

const issueCodes = (issues: { code: string }[]) => issues.map(x => x.code);

describe('transaction policy checks', () => {
  it('flags dust and low fee', () => {
    expect(issueCodes(analyzeTransaction({ vsize: 140, feeSat: 90, outputValuesSat: [500] }).issues))
      .toEqual(expect.arrayContaining(['fee.min_relay.too_low', 'output.dust']));
  });

  it('accepts a simple high-fee transaction fixture', () => {
    expect(analyzeTransaction({ vsize: 155, feeSat: 620, outputValuesSat: [10_000], signalsRbf: true }).ok).toBe(true);
  });
});

describe('package policy checks', () => {
  it('calculates package-level summary', () => {
    expect(analyzePackage({ transactions: [{ vsize: 150, feeSat: 100 }, { vsize: 100, feeSat: 900 }] })
      .summary.packageFeeRateSatVb).toBe(4);
  });
});
