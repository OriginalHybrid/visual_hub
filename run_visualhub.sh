#!/usr/bin/env bash
# VisualHub local runner.
#
# Usage:
#   ./run_visualhub.sh                 # start the dev server
#   ./run_visualhub.sh dev --port 5173  # extra args go to the npm script
#   ./run_visualhub.sh build           # production build
#   ./run_visualhub.sh preview         # serve dist (builds it if missing)
#   ./run_visualhub.sh check           # run every content validator
#   ./run_visualhub.sh --stop          # stop the server started by this script
#
# On Windows, run it from Git Bash or WSL:
#   bash run_visualhub.sh
# (or use run_visualhub.ps1 from PowerShell)
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WEBAPP="$ROOT/webapp"
PIDFILE="$ROOT/.visualhub-run.pid"
MODE="${1:-dev}"
if [ "$#" -gt 0 ]; then shift; fi

kill_tree() {
  local pid="$1" child
  for child in $(pgrep -P "$pid" 2>/dev/null || true); do
    kill_tree "$child"
  done
  kill -TERM "$pid" 2>/dev/null || true
}

stop_server() {
  if [ ! -f "$PIDFILE" ]; then
    echo "No running VisualHub server."
    return
  fi
  local pid
  pid="$(head -n 1 "$PIDFILE" 2>/dev/null || true)"
  rm -f "$PIDFILE"
  if [ -z "$pid" ] || ! kill -0 "$pid" 2>/dev/null; then
    echo "No running VisualHub server (stale pid file removed)."
    return
  fi
  echo "==> Stopping VisualHub server (pid $pid)…"
  if command -v taskkill >/dev/null 2>&1; then
    # Git Bash: the shell pid differs from the Windows pid taskkill needs.
    local winpid
    winpid="$(ps -p "$pid" -o winpid= 2>/dev/null | tr -d '[:space:]' || true)"
    taskkill //PID "${winpid:-$pid}" //T //F >/dev/null 2>&1 || true
  elif command -v pgrep >/dev/null 2>&1; then
    kill_tree "$pid"
  else
    kill -TERM "$pid" 2>/dev/null || true
  fi
  echo "Stopped."
}

if [ "$MODE" = "--stop" ] || [ "$MODE" = "stop" ]; then
  stop_server
  exit 0
fi

command -v node >/dev/null 2>&1 || { echo "error: Node.js is required (20+)." >&2; exit 1; }
command -v npm >/dev/null 2>&1 || { echo "error: npm is required." >&2; exit 1; }

if [ ! -d "$WEBAPP/node_modules" ]; then
  echo "==> Installing webapp dependencies…"
  (
    cd "$WEBAPP"
    if [ -f package-lock.json ]; then npm ci; else npm install; fi
  )
fi

run_script() {
  local script="$1"
  shift
  if [ "$#" -gt 0 ]; then
    exec npm run "$script" -- "$@"
  else
    exec npm run "$script"
  fi
}

# Foreground server with a pid file so another terminal can stop it.
run_server() {
  local script="$1"
  shift
  if [ -f "$PIDFILE" ]; then
    local old
    old="$(head -n 1 "$PIDFILE" 2>/dev/null || true)"
    if [ -n "$old" ] && kill -0 "$old" 2>/dev/null; then
      echo "error: VisualHub is already running (pid $old). Use --stop first." >&2
      exit 1
    fi
    rm -f "$PIDFILE"
  fi
  printf '%s\n' "$$" > "$PIDFILE"
  trap 'rm -f "$PIDFILE"' EXIT
  trap 'exit 130' INT
  trap 'exit 143' TERM
  if [ "$#" -gt 0 ]; then
    npm run "$script" -- "$@"
  else
    npm run "$script"
  fi
}

case "$MODE" in
  dev | start)
    echo "==> VisualHub dev server · Node $(node -v) · Ctrl+C to stop"
    cd "$WEBAPP"
    run_server dev "$@"
    ;;
  build)
    cd "$WEBAPP"
    run_script build "$@"
    ;;
  preview)
    cd "$WEBAPP"
    if [ ! -d dist ]; then
      echo "==> No dist/ yet, building first…"
      npm run build
    fi
    run_server preview "$@"
    ;;
  check | validate)
    cd "$ROOT"
    echo "==> Lessons"
    node tools/validate-lessons.mjs
    echo "==> Widget indices"
    node tools/check-widget-indices.mjs
    echo "==> SQL"
    node tools/validate-sql.mjs
    echo "==> System Design"
    node tools/validate-system-design.mjs
    echo "==> All content checks passed"
    ;;
  *)
    echo "error: unknown mode \"$MODE\" (use dev, build, preview, check or --stop)" >&2
    exit 1
    ;;
esac
