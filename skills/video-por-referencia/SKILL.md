---
name: video-por-referencia
description: Aprende um jeito de editar a partir de vídeos de referência e produz shorts animados verticais (Reels/TikTok) nesse jeito, com pesquisa de fontes, narração na voz do usuário, animação em código e som. Use quando o usuário mandar um vídeo, link ou arquivo de referência ("olha esse canal", "quero nesse estilo", "o que dá para trazer disso", "aprende com isso"), pedir um vídeo curto contando uma história ou curiosidade (santos, liturgia, Advento, Natal), pedir vários vídeos em lote, trocar o visual de uma série, ou der um retorno sobre um vídeo feito assim. Não é para editar gravações de pessoa falando para a câmera.
---

# Vídeo por referência

O usuário mostra o que gosta; você extrai **como funciona**, constrói com identidade própria e vai guardando o que aprende. Fale em português do Brasil.

Antes de começar, leia [aprendizados](references/aprendizados.md): são as preferências e correções já ditas. As fichas em `references/referencias/` mostram o que cada referência ensinou.

## 1. Quando chega uma referência

```bash
sh <pasta-da-skill>/scripts/analisar_referencia.sh "video.mp4" "pasta/analise"
```

Leia as folhas de quadros e a abertura, não só os números. Para um link, veja no navegador; não baixe arquivo sem autorização.

Escreva a ficha `references/referencias/<nome>.md` separando:

- **Mecânica** (pode trazer): gancho, o que há no primeiro quadro, camadas de texto, ritmo, duração, como troca de cena, como prova o que diz, como termina.
- **Visual** (é a identidade do outro): paleta, traço, personagens, tipografia. Não copie. Quando copiamos o visual de uma referência, o usuário rejeitou por ficar parecido demais.

Responda com o que dá para adaptar, em exemplos do nicho dele.

## 2. Visual: amostras antes de construir

Se a série ainda não tem visual definido, ou o usuário quer trocar, desenhe **3 quadros parados** da mesma cena, bem diferentes entre si, e mostre lado a lado com pontos fortes e fracos. Só construa depois da escolha. Gosto visual não se adivinha, e um vídeo inteiro no estilo errado é trabalho perdido.

## 3. Fatos e roteiro

- Pesquise na internet e abra as páginas. Não invente nada.
- Cada fala com fato tem fonte. Lenda e tradição são ditas como tal ("conta a tradição", "é lenda").
- Diga quais fontes são fracas e o que não conseguiu conferir.
- Entregue o roteiro em tabela (fala, o que aparece na tela, fonte), salvo em `SCRIPT_<tema>.md`.
- **Peça aprovação antes de gerar a voz**, dizendo o custo estimado em créditos (cerca de 600 créditos por 1.000 caracteres, nas duas tomadas).

Estrutura que funcionou: título já no primeiro quadro, fala começando na hora, algo novo a cada poucos segundos, nome/data/número no alto, fonte pequena abaixo, legenda de até 3 palavras, pergunta no fim e ponte para o próximo.

## 4. Narração

Use a voz clonada do usuário (ver aprendizados), uma única geração com as 2 tomadas padrão: gerar de novo cobra de novo. Escreva por extenso anos e números no texto da voz.

Transcreva as duas e escolha pelo que saiu certo. Se cada uma acertou um trecho, emende numa pausa. Quando o usuário mudar só uma frase, grave **só a frase** e encaixe no mesmo tempo (ajuste de velocidade pequeno), assim as cenas não precisam mudar.

Tempos por palavra: use os do ElevenLabs quando vierem; senão whisperx e `audio/alinhar.py whisper.json texto.txt legendas.json` (uma frase do roteiro por linha).

## 5. Montar o vídeo

```bash
sh <pasta-da-skill>/scripts/novo_projeto.sh "pasta/do/projeto"
```

Se o projeto já existe, reaproveite-o. O modelo traz o estilo em camadas:

- `src/base/moldura.tsx`: câmera, título no alto, legenda, capa. Você só entrega `cenas` (tempos), `infos` (títulos e fontes) e a função `cena(n, t, cam)`.
- `src/base/figuras.tsx`: céu, janelas, vela, cabeça, pessoa.
- `src/videos/exemplo/`: copie para começar um vídeo.

Outro estilo escolhido nas amostras vira outra moldura ao lado desta.

Desenhe personagens e objetos próprios de cada história; amarre cada animação à palavra que a pede. Depois gere o som (`audio/som.py eventos.json`) e confira quadros antes de renderizar:

```bash
node scripts/fotos.mjs MinhaComposicao 1,4,9,15
```

Olhe procurando: texto estourando ou sobrepondo desenho, cabeça solta, personagem que parece outro, cena vazia.

## 6. Renderizar e entregar

```bash
sh scripts/final.sh Composicao nome audio/mix.wav 47.8
```

- Um vídeo por vez. Em um Mac de 8 GB, dois juntos travam o navegador. Para vários, use `scripts/lote.sh`.
- A renderização é em blocos e retoma de onde parou.
- Para corrigir só um trecho, renderize aqueles quadros e emende, em vez de refazer tudo.
- Entregue a cópia `_celular.mp4` (o envio para o celular tem limite de 30 MB; se passar, reduza), a capa e um `legenda_<tema>.txt` com as fontes.
- Diga o que foi medido e o que não foi. Você não ouve o áudio: peça para conferir pronúncia de nomes e volume dos efeitos.

## 7. Em lote

Quando pedirem vários: pesquise todos, mostre todos os roteiros de uma vez com o total de créditos, receba uma aprovação só, gere as vozes, desenhe e deixe renderizando em fila. Entregue cada um assim que ficar pronto, começando pelo que tem data mais próxima.

## 8. Aprender

Depois de cada entrega, quando o usuário corrigir, rejeitar ou elogiar algo, registre em [aprendizados](references/aprendizados.md): o que foi dito, por quê e como aplicar. Atualize a linha existente em vez de repetir. É isso que faz o próximo vídeo sair mais certo. Não grave segredos nem dados pessoais além do necessário para produzir.
