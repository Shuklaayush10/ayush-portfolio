import { useLayoutEffect, useRef } from "react";

const { min, max, random, cos, sin, PI } = Math;
export const smooth = (n: number) => {
  const v = min(1, max(0, n));
  return v * v * (3 - 2 * v);
};
export const splitTime = 1260;
// Binary divisions. Each pair shares the exact location of its parent.
const generations = [[[0, 0]]];
for (let i = 1; i <= 10; i++) {
  const next = generations[i - 1].flatMap(([x, y], k) => {
    const a = i * 1.67 + k * 2.39996 + 0.25 * sin(k * 17);
    const r = (0.5 + 0.5 * random()) * (0.27 + 0.09 * sin(i * 2));
    return [
      [x + r * cos(a), y + r * sin(a)],
      [x - r * cos(a), y - r * sin(a)],
    ];
  });
  generations.push(next);
}
export const seeds = generations[10];
export type Clock = { current: number };
type Dot = { x: number; y: number; v: number; w: number; seed: number };
type Group = { node: HTMLElement; dots: Dot[]; start: number; hero: boolean };

// Draw the rendered words and outlines to a small, offscreen stencil.
function sample(el: HTMLElement, hero: boolean) {
  const box = el.getBoundingClientRect(),
    c = document.createElement("canvas");
  c.width = Math.ceil(box.width);
  c.height = Math.ceil(min(box.height, innerHeight * 1.5));
  if (!c.width || !c.height) return [];
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = ctx.strokeStyle = "white";
  ctx.lineWidth = 2;
  const outline = (node: Element) => {
    const r = node.getBoundingClientRect();
    if (!r.width || !r.height) return;
    ctx.beginPath();
    ctx.roundRect(
      r.x - box.x + 1,
      r.y - box.y + 1,
      max(0, r.width - 2),
      max(0, r.height - 2),
      parseFloat(getComputedStyle(node).borderRadius) || 0,
    );
    ctx.stroke();
  };
  const borders =
    "button,a,.panel,.card,input,textarea,.tags span,.branch,svg,img";
  if (el.matches(borders)) outline(el);
  el.querySelectorAll(borders).forEach(outline);
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent || "";
    if (!text.trim() || node.parentElement?.closest("svg,canvas,script,select"))
      continue;
    const s = getComputedStyle(node.parentElement!);
    const size = parseFloat(s.fontSize);
    ctx.font = s.fontWeight + " " + s.fontSize + " " + s.fontFamily;
    ctx.letterSpacing = s.letterSpacing === "normal" ? "0px" : s.letterSpacing;
    for (const word of text.matchAll(/\S+/g)) {
      range.setStart(node, word.index!);
      range.setEnd(node, word.index! + word[0].length);
      const r = range.getBoundingClientRect();
      if (!r.width || r.top > box.top + c.height) continue;
      ctx.fillText(
        s.textTransform === "uppercase" ? word[0].toUpperCase() : word[0],
        r.left - box.left,
        r.top - box.top + r.height * 0.5 + size * 0.36,
      );
    }
  }
  const pixels = ctx.getImageData(0, 0, c.width, c.height).data;
  const dots: Dot[] = [];
  const step = hero ? 2 : 3;
  for (let y = 0; y < c.height; y += step)
    for (let x = 0; x < c.width; x += step) {
      if (pixels[(y * c.width + x) * 4 + 3] < 50) continue;
      const a = random() * PI * 2;
      dots.push({ x, y, v: cos(a), w: sin(a), seed: random() });
    }
  const cap = hero ? (innerWidth < 760 ? 3800 : 11500) : 3400;
  if (dots.length <= cap) return dots;
  return Array.from(
    { length: cap },
    (_, i) => dots[Math.floor((i * dots.length) / cap)],
  );
}

export function Assembly({ clock }: { clock: Clock }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!,
      root = canvas.parentElement!;
    let raf = 0,
      alive = true,
      ready = false,
      opening = scrollY < 8,
      prior = scrollY;
    const groups = new Map<HTMLElement, Group>();
    const hero = Array.from(
      root.querySelectorAll<HTMLElement>(
        "header,#Home .intro,#Home .strip,.dock",
      ),
    );
    const nodes = Array.from(
      root.querySelectorAll<HTMLElement>(
        ".page > :not(.tree,.cards,.split),.tree>.branch,.cards>.card,.page>.split>*,footer",
      ),
    );
    function resize() {
      const d = Math.min(devicePixelRatio, 1.5);
      canvas.width = innerWidth * d;
      canvas.height = innerHeight * d;
      ctx.scale(d, d);
      ctx.fillStyle = "white";
    }
    function finish() {
      opening = false;
      clock.current = 0;
      root.classList.remove("dividing");
      for (const el of hero) {
        el.style.removeProperty("opacity");
        groups.delete(el);
      }
    }
    function skip() {
      if (opening) finish();
    }
    function key(e: KeyboardEvent) {
      if (["Escape", "Tab", "Enter", " "].includes(e.key)) skip();
    }
    function schedule() {
      if (!raf && alive) raf = requestAnimationFrame(draw);
    }
    function register(el: HTMLElement, hero: boolean, start: number) {
      groups.set(el, { node: el, dots: sample(el, hero), hero, start });
    }
    function draw(now: number) {
      raf = 0;
      const w = innerWidth,
        h = innerHeight;
      ctx.clearRect(0, 0, w, h);
      const age = now - clock.current;
      if (opening && age >= 2600) finish();
      if (opening && age < splitTime) {
        const level = max(0, ((age - 235) / (splitTime - 235)) * 10);
        const i = min(9, Math.floor(level)),
          q = smooth(level - i);
        const size = max(1.1, 6 - level * 0.54);
        ctx.globalAlpha = 1;
        ctx.shadowColor = "white";
        ctx.shadowBlur = level < 5 ? size * 2.5 : 0;
        generations[i + 1].forEach(([x, y], j) => {
          if (level === 0 && j !== 0) return;
          const [px, py] = generations[i][j >> 1];
          ctx.beginPath();
          ctx.arc(
            w * (0.5 + 0.36 * (px + (x - px) * q)),
            h * (0.5 + 0.36 * (py + (y - py) * q)),
            size,
            0,
            PI * 2,
          );
          ctx.fill();
        });
        ctx.shadowBlur = 0;
      }
      if (opening && age > 650 && !ready) {
        ready = true;
        hero.forEach((el) => register(el, true, clock.current + splitTime));
      }
      for (const [el, g] of groups) {
        const age = now - g.start,
          progress = age / (g.hero ? 1290 : 890);
        if (progress < 0) continue;
        if (
          progress >= 1 ||
          !el.isConnected ||
          (el.contains(document.activeElement) && !g.hero)
        ) {
          el.style.removeProperty("opacity");
          groups.delete(el);
          continue;
        }
        const box = el.getBoundingClientRect();
        el.style.opacity = String(smooth((progress - 0.54) / 0.39));
        const fade = 1 - smooth((progress - 0.68) / 0.32);
        ctx.globalAlpha = fade * (g.hero ? 0.91 : 0.78);
        const size = g.hero ? 1.65 : 1.9;
        for (let i = 0; i < g.dots.length; i++) {
          const dot = g.dots[i],
            toX = box.x + dot.x,
            toY = box.y + dot.y;
          const seed = seeds[(i * 397) % seeds.length];
          const fromX = g.hero
            ? w * (0.5 + seed[0] * 0.36)
            : box.x + box.width * 0.5 + seed[0] * min(w * 0.43, 390);
          const fromY = g.hero
            ? h * (0.5 + seed[1] * 0.36)
            : box.y + min(box.height * 0.5, 180) + seed[1] * 240;
          const f = smooth((progress - dot.seed * 0.14) / 0.67),
            arc = 4 * f * (1 - f) * (g.hero ? 95 : 63);
          const x = fromX + (toX - fromX) * f + dot.v * arc,
            y = fromY + (toY - fromY) * f + dot.w * arc;
          ctx.fillRect(x, y, size, size);
        }
      }
      if (opening || groups.size) schedule();
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (!entry.isIntersecting) {
            el.style.opacity = "0";
            groups.delete(el);
            continue;
          }
          if (el.contains(document.activeElement)) {
            el.style.removeProperty("opacity");
            continue;
          }
          el.style.opacity = "0";
          register(el, false, performance.now());
          schedule();
        }
      },
      { rootMargin: "0px" },
    );
    function onScroll() {
      if (Math.abs(scrollY - prior) > 3) skip();
    }
    let oldWidth = innerWidth;
    function onResize() {
      if (innerWidth === oldWidth) {
        resize();
        schedule();
        return;
      }
      oldWidth = innerWidth;
      skip();
      resize();
      for (const el of groups.keys()) el.style.removeProperty("opacity");
      groups.clear();
      schedule();
    }
    resize();
    if (opening) {
      clock.current = performance.now();
      root.classList.add("dividing");
      for (const el of hero) el.style.opacity = "0";
      schedule();
    } else clock.current = 0;
    nodes.forEach((el) => observer.observe(el));
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    addEventListener("pointerdown", skip, true);
    addEventListener("keydown", key, true);
    return () => {
      alive = false;
      finish();
      cancelAnimationFrame(raf);
      observer.disconnect();
      for (const el of nodes) el.style.removeProperty("opacity");
      for (const el of groups.keys()) el.style.removeProperty("opacity");
      removeEventListener("resize", onResize);
      removeEventListener("scroll", onScroll);
      removeEventListener("pointerdown", skip, true);
      removeEventListener("keydown", key, true);
    };
  }, [clock]);
  return <canvas className="assembly" ref={ref} aria-hidden />;
}
