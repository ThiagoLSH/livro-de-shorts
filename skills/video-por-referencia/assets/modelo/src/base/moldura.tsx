// moldura comum dos vídeos em camadas: cenas com câmera, título no alto, legenda embaixo e capa
import React from "react";
import { AbsoluteFill, getInputProps, useCurrentFrame } from "remotion";
import { Camada } from "./figuras";
import { lim, rnd, serie, suave, volta } from "./comum";

export type Cam = (prof: number) => string;
export type Info = { de: number; cima: string; baixo: string; fonte?: string };
type Palavra = [string, number, number];

export const Video: React.FC<{ blocos: Palavra[][]; cenas: number[]; infos: Info[]; chave: RegExp; selo: string; cena: (n: number, t: number, cam: Cam) => React.ReactNode }> = ({ blocos, cenas, infos, chave, selo, cena }) => {
  const t = useCurrentFrame() / 30;
  const capa = (getInputProps() as { capa?: boolean }).capa;
  const frases = React.useMemo(() => {
    const out: Palavra[][] = [];
    for (const b of blocos) for (let i = 0; i < b.length; ) {
      let q = 1;
      while (q < 3 && i + q < b.length && b.slice(i, i + q + 1).map((w) => w[0]).join(" ").length <= 17) q++;
      out.push(b.slice(i, i + q));
      i += q;
    }
    return out;
  }, [blocos]);
  const n = cenas.reduce((k, c, i) => (t >= c - 0.1 && i < cenas.length - 1 ? i : k), 0);
  const info = infos.reduce((a, b) => (t >= b.de ? b : a), infos[0]), entra = info.de < 0 ? 1 : suave((t - info.de) / 0.25);
  const frase = frases[frases.reduce((a, b, i) => (t >= b[0][1] - 0.06 ? i : a), 0)], pula = volta((t - frase[0][1] + 0.06) / 0.22);
  const largo = frase.map((w) => w[0]).join(" ").length;
  const desenha = (m: number) => {
    const p = lim((t - cenas[m]) / (cenas[m + 1] - cenas[m])), entrada = 1 - suave((t - cenas[m] + 0.1) / 0.55);
    const cam: Cam = (prof) => {
      const z = 1 + (m % 2 ? 1 - p : p) * 0.07 * (0.4 + prof) + (m ? 0.1 * entrada * prof : 0);
      return `translate(${540 + (m % 2 ? -1 : 1) * (p - 0.5) * 36 * prof} 960) scale(${z}) translate(-540 -960)`;
    };
    return <AbsoluteFill key={m} style={{ opacity: m ? suave((t - cenas[m] + 0.1) / 0.4) : 1 }}>{cena(m, t, cam)}</AbsoluteFill>;
  };
  return (
    <AbsoluteFill style={{ background: "#0d1030", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: capa ? "translateY(120px) scale(0.9)" : undefined }}>
        {n > 0 && t < cenas[n] + 0.35 && desenha(n - 1)}
        {desenha(n)}
      </AbsoluteFill>
      <Camada blur={5}>
        {serie(45).map((i) => <circle key={i} cx={rnd(i + 3) * 1080 + 25 * Math.sin(t * 0.7 + i)} cy={(((rnd(i + 71) * 1500 - t * (14 + (i % 5) * 9)) % 1500) + 1500) % 1500 + 200} r={3 + rnd(i + 5) * (i % 9 ? 5 : 20)} fill="#ffd9a8" opacity={0.14 + rnd(i + 8) * 0.26} />)}
      </Camada>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 62% at 50% 46%, transparent 55%, rgba(5,5,20,0.8) 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(rgba(8,8,28,0.82), transparent 27%, transparent 76%, rgba(8,8,28,0.85) 88%)" }} />
      <Camada>
        <g textAnchor="middle" style={{ filter: "drop-shadow(0 8px 18px rgba(0,0,0,0.75))" }}>
          <g opacity={entra} transform={`translate(0 ${(capa ? 200 : 0) + (1 - entra) * 30})`}>
            <text x="540" y="240" fontFamily="Didot" fontWeight="700" fontSize={Math.min(108, 1400 / info.cima.length)} fill="#fdf3e4" letterSpacing="3">{info.cima}</text>
            <text x="540" y="405" fontFamily="Didot" fontWeight="700" fontStyle="italic" fontSize={Math.min(166, 1480 / info.baixo.length)} fill="#ff93b3">{info.baixo}</text>
            {info.fonte && !capa && <text x="540" y="476" fontFamily="Avenir Next" fontWeight="600" fontSize="36" fill="#e4e0ff">{info.fonte}</text>}
          </g>
          {capa ? (
            <text x="540" y="1620" fontFamily="Avenir Next" fontWeight="800" fontSize="42" letterSpacing="5" fill="#ffcf7a">{selo}</text>
          ) : (
            <g transform={`translate(540 1630) scale(${0.86 + 0.14 * pula}) translate(-540 -1630)`}>
              <text x="540" y="1660" fontFamily="Avenir Next" fontWeight="800" fontSize={Math.min(92, 1450 / Math.max(largo, 1))} fill="#fdf3e4" stroke="#0d0a24" strokeWidth="10" paintOrder="stroke">
                {frase.map(([w], i) => <tspan key={i} fill={chave.test(w) ? "#ffcf7a" : "#fdf3e4"}>{(i ? " " : "") + w.toUpperCase()}</tspan>)}
              </text>
            </g>
          )}
        </g>
      </Camada>
    </AbsoluteFill>
  );
};
