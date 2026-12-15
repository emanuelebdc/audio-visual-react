#!/bin/bash
cd "$(dirname "$0")" || exit 1
if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 is required for localhost mode. You can also open index.html."
  read -r -p "Press Enter to exit."
  exit 1
fi
exec python3 START-LOCAL.py
