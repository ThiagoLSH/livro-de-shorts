# Postar e medir

Fale em português do Brasil. Esta skill cuida de **postar e aprender**. Produzir o vídeo (roteiro, voz, animação) é da skill `video-por-referencia`.

Sempre comece lendo:
- [memoria](memoria.md): o que vale hoje, com o grau de confiança de cada regra
- [diario](diario.md): o que foi postado e como foi

## Antes de postar
Confira o vídeo e responda item a item, só apontando o que falta:
1. **Trocável?** Se o vídeo pudesse sair em outro canal sem ninguém notar, proponha o detalhe que o torna do canal.
2. **Primeiro quadro.** Extraia o quadro 0 (`ffmpeg -i v.mp4 -frames:v 1`) e olhe: assunto grande, de preferência um rosto reagindo, título legível.
3. **Meio limpo.** Nenhum "segue/se inscreve" no meio da fala.
4. **Fim.** Uma pergunta verdadeira ligada ao tema (ver a ressalva sobre isca de comentário na memória).
5. **Capa** feita, com a mesma cara da série, até duas linhas de texto.
6. **Primeiras palavras** do título/legenda carregam a ideia.
7. **Rótulo de IA** se houver voz ou imagem realista feita com IA.
8. **Horário fixo.**

## Depois de postar (48 h)
Quando chegarem prints ou números:
1. Leia, nesta ordem: quantos ficaram no começo (ou taxa de pulo), tempo médio contra a duração, o segundo em que a curva cai. Depois views, comentários, envios, seguidores ganhos, origem do tráfego.
2. Se houver queda, abra o vídeo naquele segundo e diga o que está na tela e na fala ali.
3. Preencha a linha no diário. Número que não veio fica vazio; nunca estime.
4. Sugira **uma** mudança para testar no próximo, e anote como teste aberto na memória.

## Quando chega um vídeo ou link ensinando
1. Assista de verdade (transcrição e quadros dos trechos importantes).
2. Grave a ficha em `fontes/<nome>.md`: link, data, o que ensina, o que é prova e o que é opinião, se a pessoa vende algo, o que não se transfere para a plataforma do usuário.
3. Regra de plataforma (IA, monetização, alcance) se confere na web antes de entrar na memória.
4. Atualize a memória: junte com a regra que já existe; se contradiz, registre as duas e proponha um teste.

## Como a memória muda
- `hipótese`: veio de fora (vídeo, artigo). Entra assim.
- `em teste`: está sendo tentada em vídeos do usuário.
- `confirmada`: melhorou em pelo menos 3 vídeos dele. Cite quais.
- `descartada`: não melhorou, ou ele não quis. Fica registrada com o motivo.

Um vídeo que foi bem sozinho não confirma nada. O que o usuário disser que quer ou não quer vale acima de qualquer fonte. Regra confirmada que mude a produção também vai para `~/.claude/skills/video-por-referencia/references/aprendizados.md`.
