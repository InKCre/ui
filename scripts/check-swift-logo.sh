#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

if [[ -n "${1:-}" ]]; then
  changed="$(git diff --name-only "$1" HEAD -- Package.swift assets/logo/InKCreLogoAssets.swift \
    assets/logo/png Examples/LogoConsumer scripts/check-swift-logo.sh)"
  if [[ -z "$changed" ]]; then
    echo "SwiftPM Logo consumer skipped: no package or consumer changes."
    exit 0
  fi
fi

swift run --package-path Examples/LogoConsumer \
  --scratch-path "${SWIFT_SCRATCH_PATH:-.build/logo-consumer}" LogoConsumer
