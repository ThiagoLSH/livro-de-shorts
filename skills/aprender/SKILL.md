---
name: aprender
description: Grava um aprendizado novo no livro de aprendizados sobre shorts. Use com /aprender, ou quando o usuário disser "aprende com esse vídeo", "anota isso", "guarda isso no livro", ou mandar prints/números de um post para registrar.
---

# Aprender

O livro está em `~/.claude/skills/aprendizados/references/`. Leia `memoria.md` antes de escrever.

O que veio junto do comando define o caminho:
- **Uma frase** ("capa amarela deu mais clique"): grave em `memoria.md`, com a data e a origem.
- **Um link ou vídeo**: assista de verdade (transcrição e quadros), grave a ficha em `fontes/<nome>.md` (link, data, o que ensina, o que é prova e o que é opinião, se a pessoa vende algo) e leve as regras para `memoria.md`. Regra de plataforma se confere na web antes.
- **Print ou números de um post**: preencha a linha em `diario.md`. Número que não veio fica vazio. Siga a parte de 48 h de `postar.md`.
- **Um estilo de animação ou uma animação nova**: olhe **quadro a quadro**, não por amostragem (ver abaixo). Depois entra em `estilos.md` com o próximo número E, um quadro em `estilos/` e a ficha em `fontes/<nome>.md`.
- **Nada**: pergunte o que a pessoa quer gravar.

Estado: o que vem de fora entra como `hipótese`; o que a pessoa manda como preferência dela entra como `confirmada`; resultado de métrica só vira `confirmada` depois de melhorar em 3 vídeos.

Se já existe parecido, junte em vez de duplicar. Se contradiz algo do livro, mostre as duas versões e pergunte qual fica. Atualize a data no topo de `memoria.md` e responda em uma ou duas linhas com o que foi gravado.

## Animação: quadro a quadro

Os vídeos de referência ficam na pasta `Referencias/` do projeto de vídeo (a pessoa coloca lá). Se ela não disser qual, veja quais ainda não têm ficha em `fontes/`; com mais de um, pergunte.

```bash
sh ~/.claude/skills/aprender/scripts/quadro_a_quadro.sh "Referencias/video.mp4" "conferencia/quadros_<nome>"
```

Rode na pasta do projeto de vídeo. Leia **todas** as folhas, em ordem, sem pular. Anote o que só aparece entre um quadro e o outro:
- quantos quadros dura cada movimento e de quantos em quantos o desenho muda (todo quadro, de 2 em 2, de 3 em 3)
- aceleração e desaceleração, antecipação, passar do ponto e voltar, achatar e esticar, borrão
- o que se mexe junto e o que atrasa (cabelo, roupa, braço), o que nunca fica parado
- transições, câmera, texto entrando e saindo

A ficha diz quantos quadros foram vistos. Se não deu para ver todos, diga quais faltaram. Termine com como reproduzir em código e o que precisaria de imagem ou vídeo gerado (com custo).
