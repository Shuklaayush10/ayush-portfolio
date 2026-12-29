import { useEffect, useRef } from "react";

// Sample letter edges, retaining real, selectable headings underneath.
export function Trace({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const host = ref.current!,
      canvas = host.querySelector("canvas")!,
      ctx = canvas.getContext("2d")!;
    let id = 0,
      born = 0,
      last = 0,
      visible = false,
      disposed = false;
    const pad = 60;
    let points: { x: number; y: number; phase: number; drift: number }[] = [];
    function sample() {
      if (disposed) return;
      const style = getComputedStyle(host),
        size = parseFloat(style.fontSize);
      const W = (canvas.width = host.offsetWidth + pad * 2),
        H = (canvas.height = host.offsetHeight + pad * 2);
      ctx.font =
        style.fontWeight + " " + style.fontSize + " " + style.fontFamily;
      ctx.letterSpacing = style.letterSpacing;
      ctx.textBaseline = "alphabetic";
      ctx.fillText(text, pad, H / 2 + size * 0.36);
      const data = ctx.getImageData(0, 0, W, H).data;
      ctx.clearRect(0, 0, W, H);
      points = [];
      for (let y = 2; y < H - 2; y++)
        for (let x = 2; x < W - 2; x++) {
          const a = (y * W + x) * 4 + 3;
          if (
            data[a] > 90 &&
            (!data[a - 8] ||
              !data[a + 8] ||
              !data[a - W * 8] ||
              !data[a + W * 8]) &&
            Math.random() < 0.27
          )
            points.push({
              x,
              y,
              phase: Math.random() * 6.28,
              drift: Math.random() ** 3 * 18 + 1,
            });
        }
    }
    function draw(now: number) {
      if (!visible) return;
      id = requestAnimationFrame(draw);
      if (now - last < 32) return;
      last = now;
      if (!born) born = now;
      const t = (now - born) / 1000;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#fff";
      for (const p of points) {
        const spread = p.drift + Math.max(0, 1 - t + 0.04 * p.phase) ** 2 * 34;
        const phase = p.phase + t * (0.5 + p.drift * 0.04);
        const k = 0.5 + 0.5 * Math.sin(t * 2 + p.phase * 13);
        const size = 0.7 + k * 0.85;
        ctx.globalAlpha = (0.12 + 0.6 * k) * Math.min(1, spread * 0.15);
        ctx.fillRect(
          p.x + spread * Math.sin(phase),
          p.y + spread * Math.cos(phase),
          size,
          size,
        );
      }
    }
    const resize = new ResizeObserver(sample);
    resize.observe(host);
    document.fonts.ready.then(sample);
    const observe = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(id);
      if (visible) {
        born = 0;
        id = requestAnimationFrame(draw);
        host.classList.add("drawn");
      } else host.classList.remove("drawn");
    });
    observe.observe(host);
    return () => {
      disposed = true;
      cancelAnimationFrame(id);
      observe.disconnect();
      resize.disconnect();
    };
  }, [text]);
  return (
    <span ref={ref} className="trace">
      <span className="letters">{text}</span>
      <canvas aria-hidden />
    </span>
  );
}
