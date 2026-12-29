import { seeds, splitTime, type Clock } from "./Assembly";
import { useEffect, useRef } from "react";
import { sections } from "./data";

const { cos, sin, PI, sqrt, min, max, random } = Math;
const tau = 2 * PI;
const ease = (x: number) => {
  x = max(0, min(1, x));
  return x * x * (3 - 2 * x);
};
// The same points travel between surfaces, so scrolling reverses the assembly.
function surfaces(rows: number, cols: number) {
  const n = rows * cols,
    shapes = Array.from({ length: 5 }, () => new Float32Array(n * 3)),
    noise = new Float32Array(n * 4);
  for (let i = 0; i < cols; i++) {
    const u = (i / cols) * tau;
    const x = 0.265 * (sin(u) + 2 * sin(2 * u)),
      y = 0.265 * (cos(u) - 2 * cos(2 * u)),
      z = -0.29 * sin(3 * u);
    const dx = cos(u) + 4 * cos(2 * u),
      dy = -sin(u) + 4 * sin(2 * u),
      dz = -3.28 * cos(3 * u);
    const l = Math.hypot(dx, dy),
      len = Math.hypot(l, dz),
      bx = dy / l,
      by = -dx / l;
    for (let j = 0; j < rows; j++) {
      const id = i * rows + j,
        k = id * 3,
        v = ((j + random() * 0.12) / rows) * tau;
      const a = v + 3 * u + 0.55 * sin(6 * u),
        r = 0.226 + 0.043 * cos(3 * a - 9 * u) + 0.026 * sin(9 * u + 2 * v);
      const m = r * cos(a),
        p = r * sin(a);
      const xx = x + m * bx - (p * by * dz) / len,
        yy = y + m * by + (p * bx * dz) / len;
      shapes[0].set(
        [xx * 0.91 + yy * 0.415, -xx * 0.415 + yy * 0.91, z - (p * l) / len],
        k,
      );
      const h = (2 * i) / cols - 1,
        ring = sqrt(1 - h * h) * (0.83 + 0.044 * sin(13 * u + 4 * v));
      shapes[1].set([cos(v) * ring, h * 0.86, sin(v) * ring], k);
      const rr = 0.59 + 0.16 * cos(3 * v + 4 * u);
      shapes[2].set([cos(u) * rr, sin(u) * rr, 0.55 * sin(2 * u + v)], k);
      shapes[3].set(
        [h, 0.36 * sin(6 * h + v) + 0.14 * cos(11 * h), 0.55 * cos(v)],
        k,
      );
      shapes[4].set(
        [
          cos(u) * (0.68 + 0.23 * cos(v)),
          sin(u) * (0.68 + 0.23 * cos(v)),
          0.24 * sin(v) + 0.26 * sin(3 * u),
        ],
        k,
      );
      const dir = random() * tau;
      noise.set([cos(dir), sin(dir), random() ** 16, random()], id * 4);
    }
  }
  return { shapes, noise };
}
export function Field({
  still,
  level,
  clock,
}: {
  still: boolean;
  level: number;
  clock: Clock;
  weather: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!,
      ctx = c.getContext("2d", { alpha: false })!,
      mobile = innerWidth < 760;
    const { shapes, noise } = surfaces(mobile ? 78 : 152, mobile ? 320 : 610);
    let frame = 0,
      x = -500,
      y = -500,
      last = 0,
      impulse = 0,
      goal = 0,
      stage = 0,
      rad = 0,
      cx = 0,
      cy = 0,
      scale = 1,
      img: ImageData;
    const start = performance.now();
    function move(e: PointerEvent) {
      x = e.clientX * scale;
      y = e.clientY * scale;
    }
    function click(e: PointerEvent) {
      move(e);
      impulse = 3;
    }
    const elements = sections.map((k) => document.getElementById(k)!);
    function scroll() {
      let i = 0;
      while (i < 7 && elements[i + 1].offsetTop <= scrollY + 80) i++;
      goal =
        i +
        (scrollY + 80 - elements[i].offsetTop) /
          max(1, elements[i].offsetHeight);
      if (i === 0) goal = scrollY / elements[0].offsetHeight;
      if (still) draw(0);
    }
    function resize() {
      scale = min(1.7, devicePixelRatio, 1680 / innerWidth);
      c.width = innerWidth * scale;
      c.height = innerHeight * scale;
      img = ctx.createImageData(c.width, c.height);
      const box = document.querySelector(".stage")!.getBoundingClientRect();
      cx = (box.x + box.width / 2) * scale;
      cy = (box.y + scrollY + box.height * 0.526) * scale;
      rad = min(box.width, box.height) * 0.433 * scale;
      scroll();
    }
    function draw(now: number) {
      if (!still) {
        frame = requestAnimationFrame(draw);
        if (now - last < (mobile ? 32 : 24)) return;
      }
      last = now;
      const elapsed = clock.current ? now - clock.current : Infinity;
      if (elapsed < splitTime) {
        c.style.opacity = "0";
        return;
      }

      stage = still ? 0 : stage + (goal - stage) * 0.14;
      impulse *= 0.9;
      const f = min(1, scrollY / max(1, innerHeight * 0.69));
      c.style.opacity = String(1 - 0.83 * f);
      const w = c.width,
        h = c.height,
        X = cx + (w * 0.75 - cx) * f,
        Y = cy + (h * 0.51 - cy) * f,
        R = rad * (1 + 0.22 * f);
      const t = still ? 0 : (now - start) * 0.00001 * level,
        boot = (elapsed - splitTime) / 990;
      const i = Math.floor(stage),
        a = shapes[i % 5],
        b = shapes[(i + 1) % 5],
        mix = ease(stage - i);
      const spin = stage * 1.63 + 0.22 * sin(t * 0.36),
        tilt = 0.31 * sin(t * 0.45) + stage * 0.93;
      const ct = cos(tilt),
        st = sin(tilt),
        cs = cos(spin),
        ss = sin(spin),
        out = img.data;
      out.fill(0);
      const fuzz = 0.26 * sin(mix * PI),
        minD = 6000 * scale * scale;
      const brightness = min(1.85, R / 200 + 0.45);
      for (let k = 0, j = 0; k < a.length; k += 3, j += 4) {
        const seed = noise[j + 3],
          spread = noise[j + 2],
          intro = boot > 1.5 ? 0 : 1 - ease(boot - seed * 0.21);
        const jitter = 0.005 + spread * (0.09 + 0.65 * seed) + fuzz * seed;
        const u = a[k] + mix * (b[k] - a[k]),
          v = a[k + 1] + mix * (b[k + 1] - a[k + 1]),
          z = a[k + 2] + mix * (b[k + 2] - a[k + 2]);
        const tx = ct * u - st * z,
          tz = st * u + ct * z;
        const wobble = sin(u * 8 + v * 9 + t * 1.45) * 0.023;
        const r = R * (1 + tz * 0.17 + wobble);
        let px = X + (cs * tx - ss * v + noise[j] * jitter) * r,
          py = Y + (ss * tx + cs * v + noise[j + 1] * jitter) * r;
        if (intro > 0) {
          if (seed > boot * 2.1) continue;
          const [sx, sy] = seeds[(j >> 2) % 1024];
          px +=
            intro * ((0.5 + 0.36 * sx) * w - px) +
            noise[j] * R * intro * (1 - intro);
          py +=
            intro * ((0.5 + 0.36 * sy) * h - py) +
            noise[j + 1] * R * intro * (1 - intro);
        }
        const dx = px - x,
          dy = py - y,
          dd = dx * dx + dy * dy;
        if (dd < minD) {
          const repel =
            ((1 - dd / minD) ** 2 * scale * (1 + impulse) * 42) /
            max(1, sqrt(dd));
          px += dx * repel;
          py += dy * repel;
        }
        const ix = px | 0,
          iy = py | 0;
        if (ix < 1 || iy < 1 || ix >= w - 2 || iy >= h - 2) continue;
        const light =
          (36 + seed * 196) *
          brightness *
          (0.67 + tz * 0.67) *
          (0.75 + 0.25 * sin(u * 12 - v * 7 + t)) *
          (1 - 0.42 * spread);
        const index = (iy * w + ix) * 4,
          ex = px - ix,
          ey = py - iy;
        out[index] += light * (1 - ex) * (1 - ey);
        out[index + 4] += light * ex * (1 - ey);
        out[index + w * 4] += light * (1 - ex) * ey;
        out[index + w * 4 + 4] += light * ex * ey;
        if (seed > 0.92) {
          out[index] += 100;
          out[index + 4] += 62;
          out[index + w * 4] += 60;
        }
      }
      const packed = new Uint32Array(out.buffer);
      for (let j = 0; j < packed.length; j++)
        packed[j] = 0xff000000 | (out[j * 4] * 65793);
      ctx.putImageData(img, 0, 0);
    }
    resize();
    if (!still) {
      frame = requestAnimationFrame(draw);
      addEventListener("pointermove", move);
      addEventListener("pointerdown", click);
    }
    addEventListener("resize", resize);
    addEventListener("scroll", scroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("scroll", scroll);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", click);
    };
  }, [still, level]);
  return <canvas className="field" aria-hidden ref={ref} />;
}
