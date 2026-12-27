#!/usr/bin/env bash
# 新一期窗口探针：只读 HTTP，不发任何提交。
# 用法：bash scripts/watch/new-cycle.sh
# 产物：work/watch_state.json（work/ 已 gitignore）；状态变化时打印 alert
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
STATE="$ROOT/work/watch_state.json"
mkdir -p "$ROOT/work"

probe() { # url -> "code<TAB>redirect"
  curl -s -o /dev/null -m 20 -w '%{http_code}\t%{redirect_url}' "$1" || printf 'ERR\t'
}

line_berkeley() {
  local current_year year year_short season slug result code
  local checks="" triggered="" editions="" separator="" root open="no"
  current_year="$(date +%Y)"
  for ((year=current_year; year<=current_year+2; year++)); do
    year_short="$(printf '%02d' "$((year % 100))")"
    for season in sp f; do
      slug="${season}${year_short}"
      result="$(probe "https://agenticai-learning.org/${slug}")"
      code="${result%%$'\t'*}"
      checks="${checks}${checks:+ }/${slug}=${code}"
      editions="${editions}${separator}\"${slug}\":\"${code}\""
      separator=,
      if [[ "$code" == "200" ]]; then
        open="yes"
        triggered="${triggered}${triggered:+ }/${slug}"
      fi
    done
  done
  root="$(probe https://agenticai-learning.org/)"
  local q1 decl
  # Legacy F25 quiz/declaration forms are informational only; they must not mask a new edition.
  q1="$(curl -s -o /dev/null -m 20 -w '%{url_effective}' -L "https://docs.google.com/forms/d/e/1FAIpQLSeiynequI8mmo_5Ab4dUd4mtMOLkLMnxDA9MgLKQ7PBxlMMbQ/viewform" || true)"
  decl="$(curl -s -o /dev/null -m 20 -w '%{url_effective}' -L "https://forms.gle/8KKAuwJKjbXRbnaU7" || true)"
  [[ -n "$triggered" ]] && open="yes"
  BERKELEY_CHECKS="$checks"
  BERKELEY_TRIGGERED="$triggered"
  BERKELEY_JSON="$(printf '{\"berkeley\":{\"editions\":{%s},\"root\":\"%s\",\"quiz1_closed\":%s,\"decl_closed\":%s,\"window_open\":\"%s\"}' \
    "$editions" "${root%%$'\t'*}" \
    "$([[ "$q1" == *closedform* ]] && echo true || echo false)" \
    "$([[ "$decl" == *closedform* ]] && echo true || echo false)" \
    "$open")"
}

line_cip() {
  # 官网是 SPA，任何路径都 200，HTTP 无法判定开窗；给出人工核对入口
  printf '"code_in_place":{"http_check":"unreliable_spa","manual_check":"https://codeinplace.stanford.edu/"'
}

line_berkeley
payload="${BERKELEY_JSON},$(line_cip)}}"
printf '%s\n' "$payload" > "$STATE.tmp" && mv "$STATE.tmp" "$STATE"

previous_state="$STATE.prev"
[[ -f "$previous_state" ]] || previous_state=/dev/null
newly_open="$(jq -r --slurpfile previous "$previous_state" '
  .berkeley.editions as $current
  | ($previous[0].berkeley.editions // {}) as $previous_editions
  | [$current | to_entries[]
      | select(.value == "200" and $previous_editions[.key] != "200")
      | "/" + .key]
  | join(" ")
' "$STATE")"
cur_open="$(jq -r '.berkeley.window_open' "$STATE")"

echo "berkeley window_open=$cur_open (checked: $BERKELEY_CHECKS; triggered: ${BERKELEY_TRIGGERED:-none})"
echo "code in place: SPA, 需人工看 https://codeinplace.stanford.edu/"

if [[ -n "$newly_open" ]]; then
  echo "ALERT: Berkeley Agentic AI 新一期疑似开启（新返回 200: $newly_open）"
fi
cp "$STATE" "$STATE.prev"
