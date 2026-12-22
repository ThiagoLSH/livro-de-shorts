#!/bin/sh
# mede um vídeo de referência:  sh analisar_referencia.sh video.mp4 pasta_de_saida
# gera: folhas de quadros, os 3 primeiros segundos, cortes, volume, fala com tempos e ritmo
set -e
V="$1"; O="$2"
[ -f "$V" ] && [ -n "$O" ] || { echo "uso: sh analisar_referencia.sh VIDEO PASTA"; exit 1; }
mkdir -p "$O"; N=$(basename "${V%.*}")
echo "== formato"; ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate:format=duration -of compact "$V"
ffmpeg -v error -y -i "$V" -vf "fps=2/3,scale=270:480,tile=6x2:padding=6:color=white" -fps_mode vfr -q:v 3 "$O/${N}_quadros_%d.jpg"
ffmpeg -v error -y -t 3 -i "$V" -vf "fps=2,scale=270:480,tile=6x1:padding=6:color=white" -frames:v 1 -q:v 3 "$O/${N}_abertura.jpg"
echo "== cortes secos (segundos)"; ffmpeg -hide_banner -i "$V" -vf "select='gt(scene,0.25)',showinfo" -an -f null - 2>&1 | grep -o 'pts_time:[0-9.]*' | cut -d: -f2 | tr '\n' ' '; echo
echo "== volume"; ffmpeg -hide_banner -i "$V" -af ebur128 -vn -f null - 2>&1 | grep -E '^\s+(I|LRA):' || echo "sem áudio"
W="${WHISPERX:-$HOME/.edicao/venv/bin/whisperx}"; command -v "$W" >/dev/null 2>&1 || W=$(command -v whisperx || true)
if [ -n "$W" ]; then
  ffmpeg -v error -y -i "$V" -vn -ac 1 -ar 16000 "$O/$N.wav"
  "$W" "$O/$N.wav" --language pt --compute_type int8 --output_format json --output_dir "$O" >"$O/$N.log" 2>&1
  python3 - "$O/$N.json" <<'P'
import json, sys
d = json.load(open(sys.argv[1]))
print("== fala")
for s in d["segments"]: print(f"[{s['start']:.1f}-{s['end']:.1f}] {s['text'].strip()}")
w = [x for s in d["segments"] for x in s["words"] if "start" in x]
if len(w) > 1:
    p = [b["start"] - a["end"] for a, b in zip(w, w[1:])]
    print("== ritmo:", len(w), "palavras,", round(len(w) / (w[-1]["end"] - w[0]["start"]) * 60), "por minuto, maior pausa", round(max(p), 2), "s")
P
else
  echo "sem whisperx: transcreva por outro meio (por exemplo ElevenLabs, se o usuário autorizar o custo)"
fi
ls "$O" | grep "^$N" | grep jpg
