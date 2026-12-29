#!/usr/bin/env sh
# Link every skill in SOURCE into one or more TARGET folders.
# Usage: link-skills.sh [--dry-run] SOURCE TARGET [TARGET...]
set -eu

dry=0
if [ "${1:-}" = "--dry-run" ]; then dry=1; shift; fi
if [ "$#" -lt 2 ]; then
  echo "Usage: $0 [--dry-run] SOURCE TARGET [TARGET...]" >&2
  exit 2
fi
if [ ! -d "$1" ]; then echo "Source folder not found: $1" >&2; exit 1; fi

source_root=$(cd "$1" && pwd)
shift

for target in "$@"; do
  [ "$dry" -eq 1 ] || mkdir -p "$target"
  for skill in "$source_root"/*/; do
    [ -f "${skill}SKILL.md" ] || continue
    skill=${skill%/}
    link="$target/$(basename "$skill")"
    if [ -e "$link" ] || [ -L "$link" ]; then
      echo "[SKIP] already exists: $link"
    elif [ "$dry" -eq 1 ]; then
      echo "[DRY-RUN] $link -> $skill"
    else
      ln -s "$skill" "$link"
      echo "[OK] $link -> $skill"
    fi
  done
done
