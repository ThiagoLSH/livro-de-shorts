---
name: amnesia
description: Apaga algo do livro de aprendizados sobre shorts, sempre perguntando antes o que deve ser apagado. Use com /amnesia ou quando o usuário pedir "apaga isso do livro", "esquece esse aprendizado".
---

# Amnésia

O livro está em `~/.claude/skills/aprendizados/references/` (`memoria.md`, `estilos.md`, `diario.md`, `fontes/`, `postar.md`).

**Nunca apague antes de perguntar o que é para apagar e receber a resposta**, mesmo que o pedido pareça claro.

1. Leia o livro.
2. Sem alvo: pergunte "O que você quer que eu apague?" e liste os aprendizados numerados, na mesma ordem de /aprendizados. Com alvo: mostre o texto exato que encontrou e pergunte se é esse. Termine o turno aí.
3. Só depois da resposta, apague exatamente o confirmado, inclusive repetições do mesmo ponto em `postar.md` e a ficha em `fontes/` se ele pediu a fonte inteira. Nada além disso.
4. Diga o que saiu, em uma linha. "Apaga tudo" também passa pela confirmação, dizendo quantos itens vão sumir e que não tem volta.
