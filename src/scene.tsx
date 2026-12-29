import { useEffect, useRef, useState } from "react";
import { FaPython, FaJava, FaReact, FaGitAlt } from "react-icons/fa";
import { SiDjango } from "react-icons/si";
import { BrainCircuit } from "lucide-react";
import { person, projects } from "./data";

import { type Action, type Pref, weather } from "./tools";
export function Role({ still }: { still: boolean }) {
  const [v, set] = useState(person.roles[0]);
  useEffect(() => {
    if (still) return;
    let i = 0,
      s = person.roles[0],
      del = true,
      t: number;
    function next() {
      s = del ? s.slice(0, -1) : person.roles[i].slice(0, s.length + 1);
      set(s);
      if (!s) {
        i = (i + 1) % person.roles.length;
        del = false;
      }
      if (s === person.roles[i]) del = true;
      t = window.setTimeout(next, s === person.roles[i] ? 4400 : del ? 25 : 48);
    }
    t = window.setTimeout(next, 4600);
    return () => clearTimeout(t);
  }, [still]);
  return (
    <span className="role" aria-label={person.roles.join(", ")}>
      <em>&gt;_</em> {still ? person.roles[0] : v}
      <b />
    </span>
  );
}
export function Monitor({ i, act }: { i: number; act: Action }) {
  const [index, set] = useState(0),
    item = projects[index];
  return (
    <>
      <div className="row tabs">
        {projects.map((_, j) => (
          <button
            key={j}
            aria-label={"Project " + (j + 1)}
            aria-pressed={index === j}
            onClick={() => set(j)}
          >
            0{j + 1}
          </button>
        ))}
      </div>
      {i === 0 ? (
        <pre>
          {"projects = " +
            JSON.stringify(
              projects.map((v) => v.title),
              null,
              2,
            ) +
            "\nprint(projects[" +
            index +
            "])\n\n> " +
            item.title}
        </pre>
      ) : i === 1 ? (
        <>
          <img
            className="banner"
            alt="Concept illustration"
            src={"/cover" + index + ".webp"}
          />
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </>
      ) : (
        <>
          <p>
            {navigator.onLine ? "Online" : "Offline"} · {innerWidth} ×{" "}
            {innerHeight} · {navigator.language}
          </p>
          <h3>{item.title}</h3>
          <p>{item.tech}</p>
        </>
      )}
      <button className="btn primary" onClick={() => act("projects")}>
        Explore My Projects
      </button>
    </>
  );
}
export function Matrix() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current!,
      ctx = c.getContext("2d")!;
    c.width = innerWidth;
    c.height = innerHeight;
    const y = Array.from(
      { length: Math.ceil(c.width / 18) },
      () => -Math.random() * 24,
    );
    const t = setInterval(() => {
      ctx.fillStyle = "#020b1050";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = "#61ffbe";
      ctx.font = "16px monospace";
      y.forEach((v, i) => {
        ctx.fillText(
          String.fromCharCode(12449 + Math.random() * 80),
          i * 18,
          v * 18,
        );
        y[i] = v * 18 > c.height ? 0 : v + 1;
      });
    }, 55);
    return () => clearInterval(t);
  }, []);
  return <canvas ref={canvas} />;
}
