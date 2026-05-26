# Grant outline

## Project

Bitcoin Transaction Policy and Mempool Safety Toolkit

## Summary

I would like to build an open-source toolkit that helps Bitcoin wallets, services, and
application developers detect transaction relay/policy issues before broadcast.

The toolkit will focus on standardness, fee-rate safety, dust rules, RBF behavior, CPFP,
package constraints, ancestor/descendant limits, pinning-related risks, and practical
transaction construction failures that developers often discover too late.

## Why this matters

Bitcoin application developers often interact with relay policy indirectly. A transaction may
be valid by consensus rules but still not relay reliably. This creates production failures,
stuck transactions, fee-bumping problems, poor user experience, and duplicated debugging
work across projects.

A focused developer toolkit can make these issues easier to detect, reproduce, document,
and test in CI.

## Deliverables

- TypeScript library for policy analysis
- CLI for raw transactions, PSBT metadata, and transaction packages
- Test vectors for common failure modes
- Documentation for RBF, CPFP, package constraints, dust, and standardness pitfalls
- Bitcoin Core policy mapping notes
- Public repository with milestones, issues, and progress reports

## Difference from PSBT Flow

PSBT Flow is focused on PSBT workflow, inspection, and signing coordination.

This project is focused on relay policy, mempool safety, fee-bumping, package constraints,
and test infrastructure for Bitcoin developers. It can inspect PSBT-related metadata, but the
goal is policy analysis, not PSBT workflow management.
