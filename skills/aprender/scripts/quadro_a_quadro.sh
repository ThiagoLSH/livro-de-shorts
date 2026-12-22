#!/bin/sh
# todos os quadros do vídeo, em folhas de 40 (8 colunas x 5 linhas), lidas da esquerda para a direita, de cima para baixo
# uso: sh quadro_a_quadro.sh video.mp4 pasta_de_saida
set -e
V=$1; D=$2; mkdir -p "$D"; export TMPDIR="$D"
ffmpeg -nostdin -v error -y -i "$V" -vf "scale=216:-2,tile=8x5:padding=6:color=white" -fps_mode passthrough -q:v 4 "$D/folha_%04d.jpg"
ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets,r_frame_rate,width,height -of default=nw=1 "$V"
echo "folhas: $(ls "$D"/folha_*.jpg | wc -l | tr -d ' ')  (folha N começa no quadro (N-1)*40)"
