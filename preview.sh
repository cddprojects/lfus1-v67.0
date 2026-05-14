#!/usr/bin/env bash
# Local preview for static files. Uses 0.0.0.0 so it works in remote dev
# environments (Cursor / SSH): use the editor's "Ports" panel to open the forwarded URL.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"
PORT="${PORT:-8080}"
echo ""
echo "  Gather Node static preview"
echo "  ---------------------------"
echo "  Serving:  $ROOT"
echo "  URL:      http://127.0.0.1:${PORT}/"
echo ""
echo "  If you use a remote workspace, forward port ${PORT} in your editor"
echo "  and open the forwarded link (localhost on your laptop may not reach the VM)."
echo ""
exec python3 -m http.server "$PORT" --bind 0.0.0.0 --directory "$ROOT"
