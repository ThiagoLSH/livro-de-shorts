// contas usadas por todas as cenas
export const rnd = (n: number) => { const x = Math.sin(n * 91.7 + 13.1) * 43758.5453; return x - Math.floor(x); };
export const serie = (n: number) => Array.from({ length: n }, (_, i) => i);
export const lim = (x: number) => Math.max(0, Math.min(1, x));
export const suave = (x: number) => { const u = lim(x); return u * u * (3 - 2 * u); };
export const volta = (x: number) => { const u = lim(x), c = 1.9; return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
export const mistura = (a: string, b: string, k: number) => {
  const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * lim(k)).toString(16).padStart(2, "0")).join("");
};
/** piscada curta a cada ~3 s: devolve a abertura do olho */
export const olho = (t: number, k = 0) => ((t + k * 0.7) % 3.1 < 0.12 ? 0.12 : 1);

