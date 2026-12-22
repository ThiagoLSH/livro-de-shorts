# 📖 Livro de Shorts

**Skills para o Claude Code que fazem shorts animados verticais e guardam o que aprendem num livro.**

Cada correção sua, cada referência estudada e cada número de um post vira uma linha do livro. No próximo vídeo, o Claude abre o livro antes de começar. Essa é a memória: arquivos de texto no seu computador, que você pode ler, mudar e apagar.

<p align="center"><img src="docs/img/exemplo.gif" width="270" alt="Exemplo de vídeo no estilo Camadas"></p>

![Como o ciclo funciona](docs/img/fluxo.png)

## O livro de aprendizados

![O livro e os quatro comandos](docs/img/livro.png)

| Comando | O que faz |
|---|---|
| `/aprendizados` | Abre o livro, resumido, com o estado de cada item |
| `/aprender` | Grava uma frase, um link, um vídeo ou os prints de um post |
| `/reaprender` | Muda algo que já está no livro, guardando o que era antes |
| `/amnesia` | Apaga. Sempre pergunta o que apagar antes |

Cada aprendizado tem um selo, para palpite não virar verdade:

| Selo | Significado |
|---|---|
| 🌱 hipótese | veio de fora (um vídeo, um artigo) |
| 🧪 em teste | você está testando nos seus posts |
| ✅ confirmado | é preferência sua, ou melhorou o número em 3 vídeos |
| ❌ descartado | não funcionou ou você não gostou |

O livro vem em branco. Ele fica em `~/.claude/skills/aprendizados/references/`:
`memoria.md` (regras), `diario.md` (posts e números), `estilos.md` (estilos), `fontes/` (o que foi estudado) e `postar.md` (conferência antes e depois de postar).

## Estilos de animação

![Os dez estilos](skills/aprendizados/references/estilos/todos.jpg)

Da esquerda para a direita, de cima para baixo:

| | Estilo | O que vem pronto |
|---|---|---|
| E1 | **Camadas**: profundidade e luz de vela | código completo (modelo em Remotion) |
| E2 | **Cordel**: xilogravura de folheto | amostra |
| E3 | **Vitral** | amostra |
| E4 | **Pinturas clássicas** em domínio público | amostra |
| E5 | **Bonecos em cenário 3D** | usa a skill [Animated 2D/3D Xavier](https://github.com/davixavier-coder/Animated-23D-Xavier) |
| E6 | **Recorte de papel** | amostra |
| E7 | **Lousa** com giz | amostra |
| E8 | **Massinha** | amostra |
| E9 | **HQ interativa**: ilustração por IA e votação na tela (estudada a partir de @cronicasdosbarros) | receita |
| E10 | **Animação fluida**: transições e luz | receita |

"Amostra" é o quadro de referência: peça ao Claude e ele constrói nesse visual. Antes de construir um vídeo inteiro num estilo novo, ele mostra 3 quadros parados para você escolher.

Para ensinar um estilo novo: coloque o vídeo numa pasta `Referencias/` do projeto e peça `/aprender`. O Claude olha **quadro a quadro**, anota os tempos e movimentos e acrescenta E11, E12... Copie a mecânica, não a identidade de quem fez.

## Instalar

```bash
git clone https://github.com/ThiagoLSH/livro-de-shorts.git
```

```bash
mkdir -p ~/.claude/skills && cp -R livro-de-shorts/skills/* ~/.claude/skills/
```

Se você já tem uma skill com um desses nomes, o comando acima escreve por cima. Guarde uma cópia antes, principalmente do seu livro.

Abra o Claude Code e digite `/aprendizados`.

### O que precisa no computador

- [Claude Code](https://claude.com/claude-code)
- Node.js, Python 3, ffmpeg e Google Chrome
- [WhisperX](https://github.com/m-bain/whisperX) (opcional, para os tempos das legendas)
- Testado só no macOS. Em outro sistema, ajuste o caminho do Chrome nos scripts.

## Conectar o ElevenLabs (voz e imagens)

![Passo a passo da conexão](docs/img/elevenlabs.png)

**No app do Claude (site ou computador):** Configurações → Conectores → adicionar conector personalizado → cole a URL abaixo → entre na sua conta e autorize.

```
https://api.elevenlabs.io/v1/mcp-creative
```

**No Claude Code:**

```bash
claude mcp add --transport http elevenlabs https://api.elevenlabs.io/v1/mcp-creative
```

Depois digite `/mcp` dentro do Claude Code e faça o login. Não é preciso copiar chave de API.

> A versão do conector que aparece no diretório do Claude não gera imagem nem vídeo. Para o estilo E9, use o conector personalizado com a URL acima. Contas com residência de dados usam outra URL (veja a documentação).

Documentação oficial: [MCP do ElevenCreative](https://elevenlabs.io/docs/eleven-creative/mcp).

### Clonar a sua voz

1. A clonagem instantânea (*Instant Voice Cloning*) aparece a partir do plano **Starter** na [página de preços](https://elevenlabs.io/pricing). Confira lá, porque muda.
2. Grave **1 a 2 minutos** de áudio limpo, sem música nem eco, falando como você fala nos vídeos ([guia oficial](https://elevenlabs.io/docs/eleven-creative/voices/voice-cloning/instant-voice-cloning)).
3. No site do ElevenLabs, em *Voices*, crie o clone instantâneo e envie o áudio. Clone apenas a sua própria voz, ou a de quem autorizou.
4. Peça ao Claude: *"liste minhas vozes no ElevenLabs e anote a minha nos aprendizados"*.

### Quanto gasta (medido no nosso uso, em dezembro de 2026)

| O quê | Créditos, aproximado |
|---|---|
| Narração de um short (duas tomadas) | 1 por caractere do roteiro, ou menos |
| Uma imagem (`gpt-image-2.5-sunburst`) | 216 |
| Vídeo gerado de 5 s | de 1.450 a 10.000, conforme o modelo (só estimativa) |

O Claude deve dizer o custo e esperar o seu sim antes de gerar.

## Fazer o primeiro vídeo

```
/video-por-referencia faz um short de 30 segundos sobre <seu tema>
```

Ele pesquisa, mostra o roteiro em tabela com as fontes, pede aprovação, grava a sua voz, anima, confere os quadros e entrega o vídeo, a capa e a legenda.

## Ao postar

- Marque o rótulo de conteúdo gerado por IA quando usar voz clonada.
- O Claude não ouve o áudio: escute antes de publicar.

## Licença

MIT. Código de terceiros em [TERCEIROS.md](TERCEIROS.md).
