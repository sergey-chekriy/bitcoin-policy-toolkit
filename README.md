# Bitcoin Policy Toolkit

Open-source toolkit for Bitcoin transaction relay/policy analysis, mempool safety,
fee-bumping review, package constraints, test vectors, and developer infrastructure.

The project is intentionally not a wallet and not a commercial product. It is developer
infrastructure for Bitcoin wallets, services, coordinators, and application developers who
need to catch relay/policy problems before broadcast.

## Current scope

- Analyze transaction metadata, raw transactions where possible, and transaction packages
- Flag likely standardness and relay-policy problems
- Explain fee-rate, dust, RBF, CPFP and package-related risks
- Provide reusable test vectors and regression fixtures
- Offer a CLI for developers and CI pipelines
- Expose a TypeScript library for wallet/service integration

## Non-goals

- No private-key handling
- No signing
- No broadcasting by default
- No wallet UX assumptions
- No replacement for Bitcoin Core policy logic

The long-term goal is to stay close to Bitcoin Core behavior, document differences clearly,
and build fixtures that help developers understand policy failures.

## Install

```bash
npm install
npm run check
```

## CLI examples

```bash
npm run dev -- tx fixtures/tx/dust-low-fee.json
npm run dev -- tx fixtures/tx/ok-rbf.json
npm run dev -- package fixtures/packages/cpfp-example.json
```

## Library example

```ts
import { analyzeTransaction } from 'bitcoin-policy-toolkit';

console.log(analyzeTransaction({
  vsize: 140,
  feeSat: 90,
  outputValuesSat: [500, 100000],
  signalsRbf: false
}));
```

## Roadmap

### Milestone 1 - foundations

- CLI and TypeScript library skeleton
- Policy profile abstraction
- Transaction/package fixture format
- Initial dust, fee-rate, weight, RBF checks
- Documentation for wallet and service developers

### Milestone 2 - Bitcoin Core policy alignment

- Map checks to Bitcoin Core policy concepts
- Add standardness checks for script/witness/output classes
- Add ancestor/descendant/package limit modeling
- Add clear `unknown` / `requires-bitcoind` states where local logic is insufficient

### Milestone 3 - fee-bumping and mempool safety

- RBF and replacement-risk analysis
- CPFP/package fee-rate examples
- Pinning-risk documentation and examples
- Transaction package scoring and explanations

### Milestone 4 - integrations and fixtures

- JSON schema for fixtures and reports
- CI-friendly exit codes
- Example wallet/service integration
- Regression corpus for common policy failures

## Grant-positioning summary

This project supports Bitcoin developers by making transaction relay policy easier to test,
explain, and integrate into production software. It is focused on Bitcoin infrastructure,
not on a specific wallet product.
