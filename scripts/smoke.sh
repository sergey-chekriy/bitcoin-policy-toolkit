#!/usr/bin/env bash
set -euo pipefail
npm run dev -- tx fixtures/tx/dust-low-fee.json
npm run dev -- package fixtures/packages/cpfp-example.json
