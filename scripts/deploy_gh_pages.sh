#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REMOTE_URL="$(git -C "$REPO_ROOT" remote get-url origin)"

echo "==> Building production web application..."
npm --prefix "$REPO_ROOT/web" run build

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

cp -R "$REPO_ROOT/web/dist/." "$TMP_DIR/"
touch "$TMP_DIR/.nojekyll"

echo "==> Pushing static site bundle to origin/gh-pages..."
git -C "$TMP_DIR" init -b gh-pages
git -C "$TMP_DIR" add -A
git -C "$TMP_DIR" commit -m "Deploy interactive 3D SOM web platform to GitHub Pages"
git -C "$TMP_DIR" remote add origin "$REMOTE_URL"
git -C "$TMP_DIR" push -f origin gh-pages

echo "==> Deployed successfully to gh-pages branch!"
