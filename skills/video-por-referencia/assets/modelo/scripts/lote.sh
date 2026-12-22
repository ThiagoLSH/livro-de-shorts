# fila, um de cada vez:  sh scripts/lote.sh "Comp nome audio/mix.wav segundos capa" "..."
for item in "$@"; do
  set -- $item
  sh scripts/final.sh $1 $2 $3 $4 $5 > out/final_$2.log 2>&1 || echo "FALHOU $2 (rode de novo para retomar; veja out/final_$2.log)"
  grep -E '^==|SPECS|LOUD|SILENCES|FRAMES' out/final_$2.log
done
