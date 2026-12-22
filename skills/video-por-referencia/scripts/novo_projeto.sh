#!/bin/sh
# cria um projeto de vídeo a partir do modelo:  sh novo_projeto.sh "/caminho/da/pasta"
set -e
K="$(cd "$(dirname "$0")/.." && pwd)"; D="$1"
[ -n "$D" ] || { echo "uso: sh novo_projeto.sh PASTA"; exit 1; }
[ -e "$D/package.json" ] && { echo "já existe um projeto em $D (nada foi alterado)"; exit 0; }
mkdir -p "$D"; cp -R "$K/assets/modelo/." "$D/"
cd "$D"
npm install --no-audit --no-fund
python3 -m venv .venv && .venv/bin/pip install -q numpy scipy pillow
echo "projeto pronto em $D"
