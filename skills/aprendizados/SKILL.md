---
name: aprendizados
description: Abre o livro de aprendizados do usuário sobre shorts (Reels, TikTok, YouTube Shorts) e mostra de forma resumida o que já foi aprendido. Use com /aprendizados ou quando perguntarem "o que já aprendemos?". Consulte também antes de escrever o roteiro de um short, preparar uma postagem, conferir capa ou legenda, ou analisar por que um vídeo foi bem ou mal. Para gravar use aprender; para mudar, reaprender; para apagar, amnesia.
---

# Aprendizados: o livro

O livro fica em `references/`:
- [memoria.md](references/memoria.md): as regras, com o estado de cada uma, ressalvas e testes abertos
- [diario.md](references/diario.md): os posts e os números de cada um
- [estilos.md](references/estilos.md): os estilos de animação já testados, com o estado e um quadro de cada
- `references/fontes/`: uma ficha por vídeo ou link estudado
- [postar.md](references/postar.md): o roteiro de conferência antes de postar e de análise 48 h depois

## Quando chamam /aprendizados
Leia o livro e mostre, em português, **abrindo como um livro e resumido** (cabe numa tela). Só leia; não altere nada. Formato:

> 📖 **Livro de aprendizados** · atualizado em DD/MM
>
> **Capítulo 1 · Antes de gravar**
> **Capítulo 2 · Na hora de postar**
> **Capítulo 3 · Depois de postar**
> **Capítulo 4 · Cuidados**
> **Capítulo 5 · O que os nossos números dizem**
> **Capítulo 6 · Estilos de animação**
> **Fontes estudadas**

Cada aprendizado é uma linha curta, numerada em sequência pelo livro inteiro (1, 2, 3...), com o selo: 🌱 hipótese, 🧪 em teste, ✅ confirmado, ❌ descartado. O número serve para o usuário dizer "reaprende o 4". Capítulo sem nada: "ainda em branco". Termine com uma linha: `/aprender` grava, `/reaprender` muda, `/amnesia` apaga.

O capítulo 6 vem de `estilos.md`: uma linha por estilo (E1, E2...), com o selo dele (✅ em uso, 📦 guardado, 👀 só amostra, ❌ rejeitado). Numeração própria, com E. Em `/aprendizados estilos`, envie também `references/estilos/todos.jpg` com SendUserFile.

Se vier um tema junto (`/aprendizados capa`), mostre só o que o livro diz sobre ele, com a fonte.

## Fora do comando
Se o pedido for conferir um post ou analisar números, siga `references/postar.md`.
