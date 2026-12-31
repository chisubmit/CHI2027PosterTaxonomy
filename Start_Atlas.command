#!/bin/bash
cd -- "$(dirname -- "$0")" || exit 1
if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 is required. Install Python 3 before running the local atlas."
  read -r -p "Press Enter to close this window."
  exit 1
fi
python3 serve.py
