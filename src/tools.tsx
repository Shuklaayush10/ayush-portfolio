import { useEffect, useState, useRef, type ReactNode } from "react";
import { Folder, Search, TerminalSquare, Volume2, VolumeX } from "lucide-react";
import {
  person as p,
  sections,
  skills,
  projects,
  certificates,
  historyItems,
} from "./data";
import { Portrait } from "./content";
export const modes = ["Kestrel", "Developer", "Recruiter"];
export const weather = [
  "Rain",
  "Snow",
  "Cherry blossoms",
  "Clear night",
  "Sunny day",
  "Thunderstorm",
];
export const themes = ["Dark", "Light", "Automatic", "System"];
export const defaults = {
  theme: "Dark",
  mode: "Kestrel",
  weather: "Rain",
  focus: false,
  cursor: true,
  character: true,
  accent: "#ffffff",
  intensity: 65,
  hidden: false,
  volumes: [28, 18, 18, 20, 24],
  muted: [false, false, false, false, false],
  assistant: true,
  quiet: false,
};
export type Pref = typeof defaults;
export type Update = (changes: Partial<Pref>) => void;
export function readPrefs(): Pref {
  try {
    return {
      ...defaults,
      ...JSON.parse(localStorage.getItem("kestrel-v1") || "{}"),
    };
  } catch {
    return defaults;
  }
}
export function Settings({
  pref,
  update,
  sound,
  audio,
}: {
  pref: Pref;
  update: Update;
  sound: boolean;
  audio: (v: boolean) => void;
}) {
  const choose = (
    label: string,
    items: string[],
    key: "theme" | "mode" | "weather",
  ) => (
    <label>
      {label}
      <select
        value={pref[key]}
        onChange={(e) => update({ [key]: e.target.value })}
      >
        {items.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  );
  return (
    <div className="settings">
      {choose("Portfolio mode", modes, "mode")}
      {choose("Theme", pref.hidden ? [...themes, "Sakura"] : themes, "theme")}

      {(["focus", "cursor", "character", "assistant"] as const).map((v, i) => (
        <label key={v}>
          {
            [
              "Focus mode",
              "Nano particle cursor",
              "Show particle field",
              "Show navigation assistant",
            ][i]
          }
          <input
            type="checkbox"
            checked={pref[v]}
            onChange={() => update({ [v]: !pref[v] })}
          />
        </label>
      ))}
      <label>
        Animation intensity
        <input
          type="range"
          value={pref.intensity}
          onChange={(e) => update({ intensity: +e.target.value })}
        />
      </label>
      <label>
        Sound {pref.focus ? "(paused in focus mode)" : ""}
        <input
          type="checkbox"
          checked={sound}
          disabled={pref.focus}
          onChange={() => audio(!sound)}
        />
      </label>
      {["Lo-fi", "Rain", "Wind", "Keyboard", "Interface"].map((v, i) => (
        <div className="bar" key={v}>
          <button
            className="row"
            aria-pressed={pref.muted[i]}
            onClick={() =>
              update({ muted: pref.muted.map((k, j) => (i === j ? !k : k)) })
            }
          >
            {pref.muted[i] ? <VolumeX /> : <Volume2 />}
            {v}
          </button>
          <input
            aria-label={v + " volume"}
            type="range"
            value={pref.volumes[i]}
            onChange={(e) =>
              update({
                volumes: pref.volumes.map((k, j) =>
                  i === j ? +e.target.value : k,
                ),
              })
            }
          />
        </div>
      ))}
      <p>
        Shortcuts · D developer, R recruiter, F focus, T theme, ` terminal, Esc
        exit.
      </p>
      <button
        className="btn"
        onClick={() => {
          audio(false);
          update(defaults);
        }}
      >
        Reset preferences
      </button>
    </div>
  );
}
export function useAudio(pref: Pref, sound: boolean) {
  const engine = useRef<{
    ctx: AudioContext;
    track: HTMLAudioElement;
    gains: GainNode[];
  } | null>(null);
  useEffect(() => {
    if (!sound || pref.focus) {
      engine.current?.track.pause();
      engine.current?.ctx.suspend();
      return;
    }
    if (!engine.current) {
      const ctx = new AudioContext(),
        track = new Audio("/lofi.mp3");
      track.loop = true;
      const gains = pref.volumes.map(() => {
        const g = ctx.createGain();
        g.connect(ctx.destination);
        return g;
      });
      const buf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate),
        a = buf.getChannelData(0);
      for (let i = 0; i < a.length; i++) a[i] = (Math.random() - 0.5) * 0.48;
      [3500, 420].forEach((freq, i) => {
        const src = ctx.createBufferSource(),
          f = ctx.createBiquadFilter();
        src.buffer = buf;
        src.loop = true;
        f.type = "lowpass";
        f.frequency.value = freq;
        src.connect(f);
        f.connect(gains[i + 1]);
        src.start();
      });
      engine.current = { ctx, track, gains };
    }
    const { ctx, track, gains } = engine.current;
    ctx.resume();
    track.play().catch(() => {});
    gains.forEach(
      (g, i) => (g.gain.value = pref.muted[i] ? 0 : pref.volumes[i] / 100),
    );
    track.volume = gains[0].gain.value;
    function beep(i: number) {
      const o = ctx.createOscillator(),
        g = ctx.createGain();
      o.type = i === 3 ? "triangle" : "sine";
      o.frequency.value = i === 3 ? 300 + Math.random() * 300 : 850;
      g.gain.setValueAtTime(0.19, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.055);
      o.connect(g);
      g.connect(gains[i]);
      o.start();
      o.stop(ctx.currentTime + 0.06);
    }
    const click = () => beep(4),
      type = () => beep(3);
    window.addEventListener("click", click);
    window.addEventListener("keydown", type);
    return () => {
      window.removeEventListener("click", click);
      window.removeEventListener("keydown", type);
    };
  }, [sound, pref]);
}
export type Action = (cmd: string) => void;
const commands = [
  "help",
  "about",
  "skills",
  "projects",
  "education",
  "certificates",
  "contact",
  "github",
  "theme",
  "clear",
  "whoami",
  "coffee",
  "matrix",
  "weather",
  "sleep",
  "wake",
  "sudo hire ayush",
];
export function Terminal({
  act,
  auto = true,
}: {
  act: Action;
  auto?: boolean;
}) {
  const [log, write] = useState<string[]>([]),
    [cmd, set] = useState(""),
    history = useRef<string[]>([]),
    pos = useRef(0),
    end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (log.length) end.current?.scrollIntoView({ block: "nearest" });
  }, [log]);
  return (
    <div className="console shell">
      <span>ayush@portfolio ~ $ help</span>
      <p>{commands.slice(0, 11).join(" · ")}</p>
      {log.map((l, i) => (
        <pre key={i}>{l}</pre>
      ))}
      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          let s = cmd.toLowerCase().trim();
          if (!s) return;
          pos.current = history.current.push(s);
          set("");
          if (s === "clear") return write([]);
          let out =
            s === "help"
              ? commands.join(" · ")
              : s === "whoami"
                ? p.name + " · " + p.roles[0] + " · " + p.location
                : commands.includes(s)
                  ? "Running " + s + "…"
                  : "Unknown command. Try help.";
          write([...log, "$ " + s + "\n" + out]);
          if (commands.includes(s) && !["help", "whoami"].includes(s)) act(s);
        }}
      >
        <span>❯</span>
        <input
          aria-label="Terminal command"
          autoFocus={auto}
          autoComplete="off"
          spellCheck={false}
          value={cmd}
          onChange={(e) => set(e.target.value)}
          onKeyDown={(e) => {
            if (["ArrowUp", "ArrowDown"].includes(e.key)) {
              e.preventDefault();
              pos.current = Math.max(
                0,
                Math.min(
                  history.current.length,
                  pos.current + (e.key === "ArrowUp" ? -1 : 1),
                ),
              );
              set(history.current[pos.current] || "");
            }
          }}
        />
      </form>
      <div ref={end} />
    </div>
  );
}
export const files = [
  "Home.jsx",
  "About.py",
  "Skills.json",
  "Projects.js",
  "Certificates.pdf",
  "Experience.ts",
  "GitHub.md",
  "Contact.html",
  "Avatar.png",
  "README.md",
];
const groups = [
  ["src", 0, 1, 2, 3, 5, 7],
  ["certificates", 4],
  ["assets", 8],
  ["", 9, 6],
] as const;
export function Developer({
  file,
  open,
  act,
  content,
  theme,
}: {
  file: number;
  open: (v: number) => void;
  act: Action;
  content: ReactNode;
  theme: ReactNode;
}) {
  const [q, search] = useState(""),
    [terminal, show] = useState(true);
  const sources = [
    "export default () => <h1>" + p.name + "</h1>",
    "profile = " +
      JSON.stringify(
        { name: p.name, role: p.roles[0], about: p.about },
        null,
        2,
      ),
    JSON.stringify(skills, null, 2).replaceAll("|", ", "),
    "const missions = " + JSON.stringify(projects, null, 2),
    JSON.stringify(certificates, null, 2),
    "const education = " + JSON.stringify(historyItems, null, 2),
    "# GitHub " + p.github,
    '<form method="post">\n  <input name="email" />\n  <textarea name="message" />\n</form>',
    "",
    "# " +
      p.name +
      "\n" +
      p.intro +
      "\nChoose a file or enter help in the terminal.",
  ];
  const tab = (i: number) => (
    <button key={i} aria-pressed={file === i} onClick={() => open(i)}>
      {files[i]}
    </button>
  );
  return (
    <div className="ide">
      <aside>
        <strong>Ayush-Portfolio/</strong>
        <label>
          <Search size={16} />
          <input
            type="search"
            value={q}
            placeholder="Find a file"
            onChange={(e) => search(e.target.value)}
          />
        </label>
        {groups.map(([g, ...ids]) => (
          <details open key={g}>
            <summary>
              <Folder size={15} />
              {g || "Root"}
            </summary>
            {ids
              .filter((i) => files[i].toLowerCase().includes(q.toLowerCase()))
              .map(tab)}
          </details>
        ))}
      </aside>
      <main>
        <div className="filetabs">{files.map((_, i) => tab(i))}</div>
        <div className="editor" key={file}>
          {sources[file].split("\n").map((line, i) => (
            <div key={i}>
              <b>{i + 1}</b>
              <code>
                {line
                  .split(/("[^"]*"|const|export|default|profile|<\/?\w+)/g)
                  .map((t, j) => (
                    <span
                      key={j}
                      style={{
                        color: t.startsWith('"')
                          ? "var(--mint)"
                          : j % 2
                            ? "var(--pop)"
                            : undefined,
                      }}
                    >
                      {t}
                    </span>
                  ))}
              </code>
            </div>
          ))}
          {file === 8 ? <Portrait i={0} /> : content}
        </div>
        <div className="bar status">
          <button className="row" onClick={() => show(!terminal)}>
            <TerminalSquare />
            Terminal
          </button>
          {theme}
          <span>{files[file]} · UTF-8</span>
        </div>
        {terminal && <Terminal act={act} auto={false} />}
      </main>
    </div>
  );
}
