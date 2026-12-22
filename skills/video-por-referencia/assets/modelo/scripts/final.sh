# vídeo inteiro: quadros em blocos -> conserta -> mp4 -> cópia p/ celular -> capa -> conferência
# uso: sh scripts/final.sh Composicao nome audio/mix.wav segundos [quadro_da_capa]
# se parar no meio, rode de novo: retoma de onde estava
set -e
COMP=$1; NOME=$2; AUDIO=$3; N_=$(python3 -c "print(round($4*30))"); ULT=$((N_-1))
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
F=out/frames_$NOME; OUT=entrega/$NOME.mp4
mkdir -p $F entrega conferencia
for ini in $(seq 0 150 $ULT); do
  fim=$((ini+149)); [ $fim -gt $ULT ] && fim=$ULT
  [ -f $F/element-$(printf %04d $fim).jpeg ] && continue
  T=out/bloco_$NOME; rm -rf $T
  npx remotion render src/index.ts $COMP $T --sequence --frames=$ini-$fim --image-format=jpeg --jpeg-quality=95 --scale 1.3333333333333333 --gl=angle --concurrency=1 --browser-executable="$CHROME" > out/render_$NOME.log 2>&1
  for f in $T/*.jpeg; do n=$(basename $f .jpeg); n=${n#element-}; mv $f $F/element-$(printf %04d $((10#$n))).jpeg; done
  rm -rf $T; echo "bloco $ini-$fim ok"
done
[ $(ls $F | wc -l) -eq $N_ ]
DIR=$F COMP=$COMP node scripts/consertar_quadros.mjs 2>&1 | grep -E 'quadros|volta|Error' || true
ffmpeg -v error -y -framerate 30 -i $F/element-%04d.jpeg -i $AUDIO -map 0:v -map 1:a -c:v libx264 -crf 18 -pix_fmt yuv420p -vf scale=1440:2560:in_range=pc:out_range=tv -c:a aac -b:a 192k -movflags +faststart -shortest $OUT
ffmpeg -v error -y -i $OUT -vf scale=1080:1920:flags=lanczos -c:v libx264 -crf 19 -pix_fmt yuv420p -c:a copy -movflags +faststart entrega/${NOME}_celular.mp4
npx remotion still src/index.ts $COMP entrega/capa_$NOME.jpg --frame=${5:-60} --image-format=jpeg --jpeg-quality=94 --props='{"capa":true}' --gl=angle --browser-executable="$CHROME" > out/capa_$NOME.log 2>&1
.venv/bin/python scripts/short_qa.py $OUT out/qa_$NOME > /dev/null
echo "== $NOME"; grep -E 'SPECS|LOUD|SILENCES|FRAMES' out/qa_$NOME/report.md
ffmpeg -v error -y -i $OUT -vf "select='not(mod(n\,48))',scale=216:-1,tile=8x5" -frames:v 1 conferencia/resumo_$NOME.jpg
rm -rf $F
ls -lh entrega/${NOME}*.mp4
