// peças prontas do estilo em camadas: céu, janelas, vela, cabeça, pessoa
import React from "react";
import { olho, rnd, serie, suave, volta, lim } from "./comum";

export type Tom = [string, string, string]; // claro, base, sombra

export const Camada: React.FC<{ blur?: number; cam?: string; children: React.ReactNode }> = ({ blur = 0, cam, children }) => (
  <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, filter: blur ? `blur(${blur}px)` : undefined, overflow: "visible" }}>
    <g transform={cam}>{children}</g>
  </svg>
);

export const arco = (x: number, w: number, topo: number, base: number) =>
  `M${x} ${base} V${topo + w * 0.62} Q${x} ${topo + w * 0.12} ${x + w / 2} ${topo} Q${x + w} ${topo + w * 0.12} ${x + w} ${topo + w * 0.62} V${base}Z`;

export const Defs: React.FC = () => (
  <defs>
    <radialGradient id="halo"><stop offset="0" stopColor="#ffc56b" stopOpacity="0.6" /><stop offset="1" stopColor="#ffc56b" stopOpacity="0" /></radialGradient>
    <radialGradient id="aura"><stop offset="0" stopColor="#ff8fb4" stopOpacity="0.55" /><stop offset="1" stopColor="#ff8fb4" stopOpacity="0" /></radialGradient>
    <linearGradient id="alva" x1="0" x2="1"><stop offset="0" stopColor="#fff4e2" /><stop offset="1" stopColor="#a99bb8" /></linearGradient>
    <linearGradient id="pele" x1="0" x2="1"><stop offset="0" stopColor="#f6c39a" /><stop offset="0.6" stopColor="#e6a77e" /><stop offset="1" stopColor="#a96a5a" /></linearGradient>
    <linearGradient id="ouro" x1="0" x2="1"><stop offset="0" stopColor="#ffe3a0" /><stop offset="1" stopColor="#b98232" /></linearGradient>
  </defs>
);

export const Pano: React.FC<{ id: string; t: Tom }> = ({ id, t }) => (
  <linearGradient id={id} x1="0" x2="1" y2="0.3"><stop offset="0" stopColor={t[0]} /><stop offset="0.42" stopColor={t[1]} /><stop offset="1" stopColor={t[2]} /></linearGradient>
);

/** cabeça em (0,0) */
export const Cabeca: React.FC<{ t: number; k: number; barba?: boolean; feliz?: boolean }> = ({ t, k, barba, feliz }) => (
  <g>
    <ellipse cx="-102" cy="22" rx="22" ry="30" fill="#e6a77e" /><ellipse cx="102" cy="22" rx="22" ry="30" fill="#a96a5a" />
    <path d="M-104 -14 C-104 -134 104 -134 104 -14 C104 74 66 138 0 138 C-66 138 -104 74 -104 -14Z" fill="url(#pele)" />
    <path d="M-106 4 C-124 -106 -58 -148 8 -138 C92 -146 128 -86 106 12 C96 -36 84 -54 64 -66 C20 -32 -54 -56 -76 -36 C-90 -26 -100 -12 -106 4Z" fill="#3a2531" />
    <path d="M-70 -102 C-35 -126 20 -130 60 -110" stroke="#7a5566" strokeWidth="10" fill="none" strokeLinecap="round" />
    <path d="M-62 -2 q24 -12 46 0 M16 -2 q22 -12 46 0" stroke="#4a2c30" strokeWidth="9" fill="none" strokeLinecap="round" />
    {[-39, 39].map((x) => <g key={x}><ellipse cx={x} cy="30" rx="11" ry={15 * olho(t, k)} fill="#2a1a22" />{olho(t, k) === 1 && <circle cx={x + 4} cy="24" r="4" fill="#fff" />}</g>)}
    <path d="M-2 38 q-10 30 8 36" stroke="#b06e5c" strokeWidth="7" fill="none" strokeLinecap="round" />
    {barba ? (
      <g>
        <path d="M-98 42 C-92 180 -40 232 0 244 C40 232 92 180 98 42 C70 90 36 78 0 84 C-36 78 -70 90 -98 42Z" fill="#4a2f36" />
        <path d="M-28 96 q28 20 56 0" stroke="#e6a77e" strokeWidth="10" fill="none" strokeLinecap="round" />
      </g>
    ) : feliz ? <path d="M-34 90 q34 46 68 0Z" fill="#7d3b42" /> : <path d="M-30 94 q30 20 60 0" stroke="#7d3b42" strokeWidth="8" fill="none" strokeLinecap="round" />}
    {[-64, 64].map((x) => <ellipse key={x} cx={x} cy="70" rx="22" ry="12" fill="#e8648c" opacity="0.28" />)}
  </g>
);

export const Fiel: React.FC<{ t: number; x: number; y: number; s: number; t3: Tom; k: number; sobe: number; id: string }> = ({ t, x, y, s, t3, k, sobe, id }) => {
  const pula = Math.abs(Math.sin(t * 6 + k * 1.7)) * 24 * sobe;
  return (
    <g transform={`translate(${x} ${y - pula}) scale(${s})`}>
      <Pano id={id} t={t3} />
      <path d={`M-60 150 Q-150 ${190 - sobe * 80} -185 ${240 - sobe * 300} M60 150 Q150 ${190 - sobe * 80} 185 ${240 - sobe * 300}`} stroke={`url(#${id})`} strokeWidth="62" fill="none" strokeLinecap="round" />
      {[-185, 185].map((mx) => <circle key={mx} cx={mx} cy={232 - sobe * 308} r="34" fill="url(#pele)" />)}
      <path d="M-80 110 Q0 86 80 110 L152 520 Q0 552 -152 520Z" fill={`url(#${id})`} />
      <g transform="scale(0.9)"><Cabeca t={t} k={k} feliz={sobe > 0.5} /></g>
    </g>
  );
};

type Cam = (z: number, dy?: number) => string;

/** vela com a chama; o halo é menor quando são muitas */
export const Vela: React.FC<{ x: number; y: number; h: number; w: number; tom: Tom; acesa: number; t: number; halo?: number }> = ({ x, y, h, w, tom, acesa, t, halo = 2.4 }) => {
  const f = volta(acesa), tr = 1 + 0.09 * Math.sin(t * 12 + x);
  return (
    <g>
      <rect x={x - w / 2} y={y - h} width={w} height={h} rx={w * 0.2} fill={tom[1]} />
      <rect x={x - w * 0.22} y={y - h} width={w * 0.2} height={h} fill={tom[0]} opacity="0.75" />
      <rect x={x + w * 0.22} y={y - h} width={w * 0.28} height={h} rx={w * 0.12} fill={tom[2]} opacity="0.8" />
      <ellipse cx={x} cy={y - h + 4} rx={w / 2 - 2} ry={w * 0.14} fill={tom[0]} />
      {acesa > 0.01 && (
        <g transform={`translate(${x} ${y - h}) scale(${f} ${f * tr})`}>
          <circle cy={-w * 0.6} r={w * halo} fill="url(#halo)" />
          <path d={`M0 ${-w * 1.35} C${w * 0.5} ${-w * 0.55} ${w * 0.4} -4 0 0 C${-w * 0.4} -4 ${-w * 0.5} ${-w * 0.55} 0 ${-w * 1.35}Z`} fill="#ffb347" />
          <path d={`M0 ${-w * 0.8} C${w * 0.22} ${-w * 0.35} ${w * 0.18} -8 0 -6 C${-w * 0.18} -8 ${-w * 0.22} ${-w * 0.35} 0 ${-w * 0.8}Z`} fill="#fff6d8" />
        </g>
      )}
    </g>
  );
};

export const Ceu: React.FC<{ id: string; c: [string, string, string]; estrelas?: number; t: number }> = ({ id, c, estrelas = 0, t }) => (
  <g>
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.6" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient>
    <rect x="-200" y="-200" width="1480" height="2320" fill={`url(#${id})`} />
    {serie(estrelas).map((i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 5) * 1100} r={1.5 + rnd(i + 9) * 3} fill="#fff" opacity={0.2 + 0.7 * Math.abs(Math.sin(t * 2 + i))} />)}
  </g>
);

export const Janelas: React.FC<{ t: number; luz: string; traco: string }> = ({ t, luz, traco }) => (
  <g>
    {[70, 400, 760].map((x, i) => <g key={i}><path d={arco(x, 250, i === 1 ? 560 : 640, 1360)} fill={luz} opacity={i === 1 ? 0.6 : 0.4} /><path d={`M${x + 125} ${i === 1 ? 560 : 640} V1360 M${x} 960 H${x + 250} M${x} 1180 H${x + 250}`} stroke={traco} strokeWidth="12" /></g>)}
    <path d={`M470 580 L${200 + 60 * Math.sin(t * 0.4)} 1600 L${560 + 60 * Math.sin(t * 0.4)} 1600Z`} fill={luz} opacity="0.09" />
  </g>
);
