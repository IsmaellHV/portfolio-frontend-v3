import { useEffect, useRef } from 'react';

/**
 * "IHV" en 3D ASCII (estética donut.c): las iniciales como nube de puntos
 * extruida en profundidad, siempre de frente con un vaivén sutil en 3D,
 * z-buffer y brillo por cercanía. Sin dependencias — solo <pre> + rAF.
 * Se pausa fuera del viewport y respeta prefers-reduced-motion.
 */
const LUMA = '.,-~:;=!*#$@';
const W = 64;
const H = 30;

type Pt = [number, number, number];

/** Trazos de cada letra como segmentos [x1,y1,x2,y2]; alto 2 (y ∈ [-1,1]). */
const STROKES: [number, number, number, number][] = [
  // I
  [-2.4, 1, -1.4, 1],
  [-1.9, -1, -1.9, 1],
  [-2.4, -1, -1.4, -1],
  // H
  [-0.8, -1, -0.8, 1],
  [0.4, -1, 0.4, 1],
  [-0.8, 0, 0.4, 0],
  // V
  [1.0, 1, 1.7, -1],
  [2.4, 1, 1.7, -1],
];

/** Muestrea los trazos con grosor y extrusión en z. Se calcula una sola vez. */
function buildCloud(): Pt[] {
  const pts: Pt[] = [];
  const STEP = 0.055;
  const DEPTHS = [-0.3, -0.15, 0, 0.15, 0.3];
  const THICK = [-0.06, 0, 0.06];
  for (const [x1, y1, x2, y2] of STROKES) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const nx = -dy / len;
    const ny = dx / len;
    const n = Math.ceil(len / STEP);
    for (let s = 0; s <= n; s++) {
      const f = s / n;
      for (const t of THICK) {
        for (const z of DEPTHS) {
          pts.push([x1 + dx * f + nx * t, y1 + dy * f + ny * t, z]);
        }
      }
    }
  }
  return pts;
}

const CLOUD = buildCloud();

export default function AsciiInitials() {
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const pre = preRef.current;
    if (!pre) return;

    let tA = 0; // fase del vaivén horizontal
    let tB = 0; // fase del vaivén de inclinación
    let raf = 0;
    let visible = true;
    let last = 0;
    // Vaivén sutil: siempre de frente, solo "respira". rad/s, independiente del refresh rate.
    const SWAY_Y = 0.22; // ±12° en Y
    const SWAY_X = 0.09; // ±5° de inclinación
    const SPEED_A = 0.4; // ciclo ~15s
    const SPEED_B = 0.27;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const frame = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;

      const zb = new Float32Array(W * H);
      const out = new Array<string>(W * H).fill(' ');
      const A = SWAY_Y * Math.sin(tA);
      const cA = Math.cos(A), sA = Math.sin(A);
      const tilt = SWAY_X * Math.sin(tB) - 0.05;
      const cT = Math.cos(tilt), sT = Math.sin(tilt);

      let dMin = Infinity;
      let dMax = -Infinity;
      for (const [x, y, z] of CLOUD) {
        const rx = x * cA + z * sA; // rotación en Y
        const rz = z * cA - x * sA;
        const ry = y * cT - rz * sT; // inclinación en X
        const rz2 = y * sT + rz * cT;
        const D = 1 / (rz2 + 6); // perspectiva
        const px = Math.floor(W / 2 + 62 * D * rx);
        const py = Math.floor(H / 2 - 38 * D * ry);
        const o = px + W * py;
        if (px >= 0 && px < W && py >= 0 && py < H && D > zb[o]!) {
          zb[o] = D;
          if (D < dMin) dMin = D;
          if (D > dMax) dMax = D;
        }
      }

      // Brillo por cercanía, contraste normalizado por frame
      const range = dMax - dMin || 1;
      for (let o = 0; o < W * H; o++) {
        if (zb[o]! > 0) {
          const n = Math.round(((zb[o]! - dMin) / range) * (LUMA.length - 1));
          out[o] = LUMA[Math.max(0, Math.min(LUMA.length - 1, n))]!;
        }
      }

      let txt = '';
      for (let k = 0; k < W * H; k++) {
        txt += out[k];
        if (k % W === W - 1) txt += '\n';
      }
      pre.textContent = txt;

      tA += SPEED_A * dt;
      tB += SPEED_B * dt;
      if (!reduced && visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible && !reduced) {
        cancelAnimationFrame(raf);
        last = 0; // evita salto tras pausa
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(pre);

    frame(performance.now()); // primer cuadro siempre: "IHV" de frente

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <pre
      ref={preRef}
      aria-hidden="true"
      className="glow select-none text-[9px] leading-[9px] text-term-green sm:text-[11px] sm:leading-[11px]"
    />
  );
}
