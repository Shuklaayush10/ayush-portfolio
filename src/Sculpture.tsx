import { useRef, useEffect } from "react";
export function Sculpture({ index }: { index: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!;
    const { sin, cos, PI } = Math;
    let frame = 0,
      prev = 0,
      start = 0;
    function draw(now: number) {
      if (!canvas.closest(".still")) frame = requestAnimationFrame(draw);
      if (!start) start = now;
      if (now - prev < 41) return;
      prev = now;
      const still = !!canvas.closest(".still"),
        time = still ? 0 : (now - start) * 0.00065,
        scatter = still ? 0 : Math.max(0, 1 - time * 1.8) ** 2;
      ctx.clearRect(0, 0, 720, 320);
      ctx.fillStyle = "#fff";
      for (let i = 0; i < 115; i++) {
        let a = (i * PI) / 57.5;
        ctx.globalAlpha = 0.47 + 0.34 * sin(a * 4 + time);
        for (let j = 0; j < 85; j++) {
          const t = (j * PI) / 42.5;
          let x = 0,
            y = 0;
          switch (index) {
            case 0:
              x = (a - 3) * 145;
              y =
                (t - 3) * 68 +
                sin(a * 4 + t + time) * 22 +
                132 * Math.exp(-((a - 3) ** 2 + (t - 3) ** 2) * 1.6);
              break;
            case 1:
              x = (a - 3) * 135;
              y =
                sin(a * 8 + t * 0.2 + time) * 97 * sin(a * 2 - time) +
                34 * cos(t);
              break;
            case 2:
              x = (90 + 35 * cos(a)) * cos(t) + 120 * sin(a + time);
              y = (90 + 35 * cos(a)) * sin(t);
              break;
            case 3:
              x = (t - 3) * 120 + cos(a) * 80;
              y = sin(t + a * 0.45 + time) * 90 + 36 * sin(a);
              break;
            default:
              x = (a - 3) * 136;
              y = (35 + sin(a * 3 + time) * 67) * sin(t * 2 + a) + 42 * cos(t);
          }
          const jitter = sin(i * 25 + j * 76 + time) * (scatter * 126 + 1.7);
          ctx.fillRect(360 + x + jitter, 160 + y + jitter * cos(i), 1.65, 1.65);
        }
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        start = 0;
        frame = requestAnimationFrame(draw);
      }
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [index]);
  return (
    <canvas
      className="sculpture"
      ref={ref}
      width="720"
      height="320"
      aria-hidden
    />
  );
}
