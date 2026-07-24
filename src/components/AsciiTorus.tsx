import { useEffect, useRef } from 'react';

/**
 * Toro 3D renderizado en ASCII (homenaje a donut.c de Andy Sloane).
 * Proyección 3D real: rotación sobre 2 ejes, z-buffer y luminancia por
 * producto punto con el vector de luz. Sin dependencias — solo <pre> + rAF.
 * Se pausa fuera del viewport y respeta prefers-reduced-motion.
 */
const LUMA = '.,-~:;=!*#$@';
const W = 64;
const H = 30;

export default function AsciiTorus() {
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const pre = preRef.current;
    if (!pre) return;

    let A = 1.0;
    let B = 0.4;
    let raf = 0;
    let visible = true;
    let last = 0;
    // rad/s — independiente del refresh rate (60Hz y 120Hz giran igual)
    const SPEED_A = 0.65;
    const SPEED_B = 0.3;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const frame = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      const z = new Float32Array(W * H);
      const out = new Array<string>(W * H).fill(' ');
      const cA = Math.cos(A), sA = Math.sin(A);
      const cB = Math.cos(B), sB = Math.sin(B);

      for (let j = 0; j < 6.28; j += 0.07) {
        const ct = Math.cos(j), st = Math.sin(j);
        for (let i = 0; i < 6.28; i += 0.02) {
          const sp = Math.sin(i), cp = Math.cos(i);
          const h = ct + 2; // radio mayor
          const D = 1 / (sp * h * sA + st * cA + 5); // 1/z
          const t = sp * h * cA - st * sA;

          const x = Math.floor(W / 2 + (W / 2.2) * D * (cp * h * cB - t * sB));
          const y = Math.floor(H / 2 + (H / 2.4) * D * (cp * h * sB + t * cB));
          const o = x + W * y;
          const N = Math.floor(
            8 * ((st * sA - sp * ct * cA) * cB - sp * ct * sA - st * cA - cp * ct * sB),
          );

          if (y >= 0 && y < H && x >= 0 && x < W && D > z[o]!) {
            z[o] = D;
            out[o] = LUMA[Math.max(N, 0)]!;
          }
        }
      }

      let txt = '';
      for (let k = 0; k < W * H; k++) {
        txt += out[k];
        if (k % W === W - 1) txt += '\n';
      }
      pre.textContent = txt;

      A += SPEED_A * dt;
      B += SPEED_B * dt;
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

    frame(performance.now()); // primer cuadro siempre (aunque haya reduced-motion)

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
