#!/usr/bin/env bash
set -euo pipefail

# Mortgage Calculator — Build and Deploy Script
# Usage: bash build-and-deploy.sh [VERCEL_TOKEN]
# Token can also be set via $VERCEL_TOKEN env var.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SITE_DIR="${SCRIPT_DIR}/../site"

# --- Resolve Vercel token ---
VERCEL_TOKEN="${1:-${VERCEL_TOKEN:-}}"
if [[ -z "$VERCEL_TOKEN" ]]; then
  echo "ERROR: No Vercel token provided."
  echo "Usage: bash build-and-deploy.sh <VERCEL_TOKEN>"
  echo "  or set VERCEL_TOKEN environment variable."
  exit 1
fi

export VERCEL_TOKEN

# --- Validate site directory ---
if [[ ! -d "$SITE_DIR" ]]; then
  echo "ERROR: site/ directory not found at $SITE_DIR"
  exit 1
fi

cd "$SITE_DIR"

# --- Install dependencies if needed ---
if [[ ! -d "node_modules" ]]; then
  echo "Installing dependencies..."
  npm install
  echo "Dependencies installed."
fi

# --- Build ---
echo "Building site..."
if ! npm run build; then
  echo "ERROR: Build failed."
  exit 1
fi
echo "Build succeeded."

# --- Deploy to Vercel ---
echo "Deploying to Vercel (production)..."
DEPLOY_OUTPUT=$(vercel --prod --token "$VERCEL_TOKEN" --yes 2>&1)
DEPLOY_EXIT=$?

if [[ $DEPLOY_EXIT -ne 0 ]]; then
  echo "ERROR: Vercel deploy failed."
  echo "$DEPLOY_OUTPUT"
  exit 1
fi

# --- Extract deployment URL ---
DEPLOY_URL=$(echo "$DEPLOY_OUTPUT" | grep -oE 'https://[^ ]+\.vercel\.app' | tail -1)

if [[ -z "$DEPLOY_URL" ]]; then
  # Fallback: look for any https URL in output
  DEPLOY_URL=$(echo "$DEPLOY_OUTPUT" | grep -oE 'https://[^ ]+' | tail -1)
fi

if [[ -z "$DEPLOY_URL" ]]; then
  echo "Deploy completed but could not extract URL from output."
  echo "Full output:"
  echo "$DEPLOY_OUTPUT"
  exit 0
fi

echo ""
echo "========================================="
echo "  DEPLOYED SUCCESSFULLY"
echo "  URL: $DEPLOY_URL"
echo "========================================="
exit 0
