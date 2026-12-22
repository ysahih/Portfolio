#!/usr/bin/env bash
# Rebuilds public/wasm/*.wasm from the original C sources.
# Needs git and zig (pip install ziglang, or brew install zig).
set -euo pipefail
cd "$(dirname "$0")"
ZIG="${ZIG:-$(command -v zig || echo 'python3 -m ziglang')}"
SRC="${SRC:-$(mktemp -d)}"
for r in cub3D Sash; do [ -d "$SRC/$r" ] || git clone --depth 1 "https://github.com/ysahih/$r" "$SRC/$r"; done
OUT=../public/wasm; mkdir -p "$OUT"
FLAGS="-target wasm32-wasi -mexec-model=reactor -O2 -s -w -std=gnu17 -Wl,--strip-all"
WORK="$(mktemp -d)"; cp -R "$SRC/cub3D/." "$WORK"

# The one edit: cub3D.h includes MLX42 by an absolute path on a 1337 iMac.
sed -i.bak 's#"/Users/.*/MLX42.h"#<MLX42/MLX42.h>#' "$WORK/cub3D.h"
GAME=$(find "$WORK" -name '*.c' ! -name main.c)
$ZIG cc $FLAGS -Dmain=cub3d_main -Ishim -I"$WORK" -c "$WORK/main.c" -o "$WORK/main.o"
$ZIG cc $FLAGS -Ishim -I"$WORK" -Wl,-z,stack-size=262144 cub3d_host.c "$WORK/main.o" $GAME -o "$OUT/cub3d.wasm"

# minishell.h defines its global in the header, which needs one translation unit here.
S="$SRC/Sash"; UNIT="$WORK/sash.c"; cat sash_host.c > "$UNIT"
for f in "$S"/parsing/lexer/*.c "$S"/parsing/utils/lexer_utils0*.c "$S"/syntax_analyzer/*.c \
  "$S"/utils/allocate.c "$S"/utils/lst_utils.c "$S"/utils/utils0*.c; do echo "#include \"$f\"" >> "$UNIT"; done
$ZIG cc $FLAGS -Ishim -I"$S" "$UNIT" -o "$OUT/sash.wasm"
ls -l "$OUT"
