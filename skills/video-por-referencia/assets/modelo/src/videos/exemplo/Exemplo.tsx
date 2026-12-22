// Modelo de vídeo: copie esta pasta, escreva os tempos das cenas, os títulos e desenhe cada cena.
import React from "react";
import { Camada, Ceu, Defs, Fiel, Janelas, Vela } from "../../base/figuras";
import { lim, volta } from "../../base/comum";
import { Cam, Info, Video } from "../../base/moldura";
import BLOCOS from "./legendas.json";

export const EXEMPLO_FRAMES = Math.round(6 * 30);
const CENAS = [0, 3, 6]; // segundos em que cada cena começa (e o fim)
const INFOS: Info[] = [
  { de: -1, cima: "TÍTULO NO", baixo: "PRIMEIRO QUADRO" },
  { de: 3, cima: "NOME OU DATA", baixo: "EM DESTAQUE", fonte: "Fonte do fato" },
];

const cena = (n: number, t: number, cam: Cam) => (
  <>
    {/* fundo desfocado, que anda devagar */}
    <Camada blur={6} cam={cam(0.35)}><Ceu id={`bg${n}`} c={["#2a1230", "#5c2c48", "#1d0e22"]} t={t} /><Janelas t={t} luz="#ffcf8a" traco="#2a1230" /></Camada>
    {/* meio */}
    <Camada blur={3} cam={cam(0.65)}><rect x="-200" y="1390" width="1480" height="800" fill="#2b1620" /></Camada>
    {/* frente: personagens e objetos */}
    <Camada cam={cam(1)}>
      <Defs />
      <g transform={`translate(540 880) scale(${volta((t - n * 3 + 0.3) / 0.5)}) translate(-540 -880)`}>
        <Fiel id={`p${n}`} t={t} x={540} y={880} s={1.1} t3={n ? ["#7fc59a", "#3f8a68", "#1c4a42"] : ["#b98ae6", "#7b45b8", "#3d1f6b"]} k={1} sobe={n} />
      </g>
      <Vela x={880} y={1430} h={260} w={64} tom={["#fff6e2", "#efdcb4", "#a58d66"]} acesa={lim(t * 2)} t={t} />
    </Camada>
  </>
);

export const Exemplo: React.FC = () => <Video blocos={BLOCOS as [string, number, number][][]} cenas={CENAS} infos={INFOS} chave={/exemplo|história/i} selo="MINHA SÉRIE · 1" cena={cena} />;
