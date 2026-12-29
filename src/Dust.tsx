import { useRef, useEffect } from "react";
export function Dust({ day, level }: { day: boolean; level: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!,
      ctx = c.getContext("2d")!;
    let x = -120,
      y = -120,
      frame = 0,
      hover = false,
      fine = false,
      last = 0;
    let motes: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
    }[] = [];
    function resize() {
      const d = Math.min(devicePixelRatio, 2);
      c.width = innerWidth * d;
      c.height = innerHeight * d;
      ctx.scale(d, d);
    }
    function burst(n: number, f: number) {
      for (let j = 0; j < n; j++) {
        const a = Math.random() * 6.28,
          v = Math.random() * f;
        motes.push({ x, y, vx: v * Math.sin(a), vy: v * Math.cos(a), life: 1 });
      }
      motes = motes.slice(-150);
    }
    function move(e: PointerEvent) {
      fine = e.pointerType === "mouse";
      x = e.clientX;
      y = e.clientY;
      hover = !!(e.target as Element).closest?.("a,button,select");
      if (fine) burst(2, 1.8);
    }
    function tap(e: PointerEvent) {
      move(e);
      burst(30, 6);
    }
    function leave() {
      fine = false;
    }
    function draw(t: number) {
      frame = requestAnimationFrame(draw);
      if (!fine && !motes.length) {
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        return;
      }
      const dt = Math.min(2, (t - last) / 16.67);
      last = t;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.fillStyle = "#fff";
      for (const m of motes) {
        m.x += dt * m.vx;
        m.y += dt * m.vy;
        m.life -= dt * 0.036;
        ctx.globalAlpha = Math.max(0, m.life * 0.85);
        ctx.fillRect(m.x, m.y, 2, 2);
      }
      motes = motes.filter((m) => m.life > 0);
      if (fine) {
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(x, y, 2.3, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 28; i++) {
          const a = i * 2.4 + t * 0.00001 * level,
            rad = (hover ? 17 : 10) + Math.sin(t * 0.003 + i * 5) * 3;
          ctx.globalAlpha = 0.55 + 0.4 * Math.cos(i + t * 0.003);
          ctx.fillRect(x + rad * Math.cos(a), y + rad * Math.sin(a), 1.6, 1.6);
        }
      }
    }
    resize();
    addEventListener("resize", resize);
    addEventListener("pointermove", move);
    addEventListener("pointerdown", tap);
    document.addEventListener("pointerleave", leave);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", tap);
      document.removeEventListener("pointerleave", leave);
    };
  }, [day, level]);
  return <canvas ref={ref} className="dust" aria-hidden />;
}
