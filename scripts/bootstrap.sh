#!/usr/bin/env bash
set -euo pipefail

corepack enable
pnpm install
pnpm build
pnpm test

echo "Pumpet bootstrap complete."
