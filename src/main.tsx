import { Assembly } from "./Assembly";
import { Trace } from "./Trace";
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import {
  Sun,
  Moon,
  TerminalSquare,
  Settings2,
  Menu,
  X,
  FolderOpen,
  Send,
  Mouse,
  CloudRain,
  AudioLines,
  VolumeX,
  CodeXml,
  BriefcaseBusiness,
  Printer,
  ChevronsUp,
  Maximize2,
  Minus,
  Volume2,
  Sparkles,
} from "lucide-react";
import { person as p, sections } from "./data";
import {
  About,
  Projects,
  Skills,
  Education,
  Certificates,
  Github,
  Contact,
  Dialog,
  Socials,
  Portrait,
} from "./content";
import {
  Developer,
  Settings,
  Terminal,
  readPrefs,
  weather,
  useAudio,
  type Pref,
} from "./tools";
import { Matrix, Monitor } from "./scene";
import { Field } from "./Field";
import { Dust } from "./Dust";
import {
  ArrowUpRight,
  ArrowDown,
  Command,
  MapPin,
  Scan,
  RotateCcw,
} from "lucide-react";
import "./style.css";
import "./nano.css";
import { tips } from "./Guide";
const headings = [
  "",
  "About Me",
  "Technical Skills",
  "Featured Projects",
  "Certificates & Achievements",
  "Education & Experience",
  "GitHub Activity",
  "Let's Build Something Amazing Together.",
];
function App() {
  const [pref, save] = useState(readPrefs),
    [panel, open] = useState(""),
    [file, select] = useState(0),
    [sound, audio] = useState(false),
    [menu, toggle] = useState(false),
    [active, setActive] = useState(0),
    [effect, fx] = useState(""),
    [iteration, replay] = useState(0),
    [assistant, chat] = useState(false),
    [minute, tick] = useState(new Date()),
    [dark, system] = useState(
      matchMedia("(prefers-color-scheme:dark)").matches,
    ),
    [reduce, reduceMotion] = useState(
      matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const clock = useRef(0);
  const clicks = useRef(0),
    timer = useRef(0),
    secret = useRef(""),
    progress = useRef<HTMLDivElement>(null),
    cursor = useRef<HTMLDivElement>(null);
  const dev = pref.mode === "Developer",
    pro = pref.mode === "Recruiter",
    still = pref.focus || reduce || !pref.intensity || pro,
    day =
      pref.theme === "Light" ||
      (pref.theme === "Automatic" &&
        minute.getHours() >= 6 &&
        minute.getHours() < 18) ||
      (pref.theme === "System" && !dark);
  const update = (changes: Partial<Pref>) => {
    if (changes.assistant === false || changes.character === false) chat(false);
    if (changes.mode && changes.mode !== pref.mode) {
      open("");
      toggle(false);
      chat(false);
      select(active);
      window.scrollTo(0, 0);
    }
    if (changes.weather === "Sunny day") changes.theme = "Light";
    if (changes.weather === "Clear night") changes.theme = "Dark";
    if (changes.theme === "Light" && !changes.weather)
      changes.weather = "Sunny day";
    if (changes.theme === "Dark" && !changes.weather) changes.weather = "Rain";
    save((old) => ({ ...old, ...changes }));
  };
  useEffect(() => {
    try {
      localStorage.setItem("kestrel-v1", JSON.stringify(pref));
    } catch {}
  }, [pref]);
  useAudio(pref, sound && !pro);
  const theme = () => update({ theme: day ? "Dark" : "Light" });
  function show(s: string, duration = 3300) {
    clearTimeout(timer.current);
    fx(s);
    timer.current = window.setTimeout(() => fx(""), duration);
  }
  function go(i: number) {
    open("");
    toggle(false);
    chat(false);
    setActive(i);
    if (dev) {
      select(i);
      return;
    }
    document
      .getElementById(sections[i])
      ?.scrollIntoView({ behavior: still ? "instant" : "smooth" });
  }
  function act(cmd: string) {
    const i = sections.findIndex((s) => s.toLowerCase() === cmd);
    if (i >= 0) return go(i);
    if (cmd === "sudo hire ayush") return go(7);
    if (cmd === "theme") return theme();
    if (["weather", "window"].includes(cmd)) {
      const v = weather[(weather.indexOf(pref.weather) + 1) % weather.length];
      update({ weather: v });
      if (cmd === "weather") open("");
      show(v, 1600);
      return;
    }
    if (cmd === "wake") {
      fx("");
      open("");
      return;
    }
    if (["sleep", "coffee", "matrix", "hello", "cat", "power"].includes(cmd)) {
      open("");
      show(cmd, cmd === "sleep" ? 20000 : cmd === "matrix" ? 8500 : 3300);
      return;
    }
    open(cmd);
  }
  useEffect(() => {
    const themeQuery = matchMedia("(prefers-color-scheme:dark)"),
      motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      system(themeQuery.matches);
      reduceMotion(motionQuery.matches);
    }
    themeQuery.addEventListener("change", sync);
    motionQuery.addEventListener("change", sync);
    const clock = setInterval(() => tick(new Date()), 30000);
    return () => {
      clearInterval(clock);

      themeQuery.removeEventListener("change", sync);
      motionQuery.removeEventListener("change", sync);
    };
  }, []);
  useEffect(() => {
    function scroll() {
      if (dev) return;
      const i = sections.reduce(
        (v, s, i) =>
          (document.getElementById(s)?.getBoundingClientRect().top ??
            Infinity) <
          innerHeight * 0.38
            ? i
            : v,
        0,
      );
      setActive(
        scrollY + innerHeight >= document.body.scrollHeight - 4 ? 7 : i,
      );
      if (progress.current)
        progress.current.style.transform =
          "scaleX(" +
          scrollY / Math.max(1, document.body.scrollHeight - innerHeight) +
          ")";
    }
    scroll();
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, [dev, pro]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        fx("");
        chat(false);
        toggle(false);

        if (!document.querySelector("dialog")) open("");
        return;
      }
      if (
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        panel ||
        /INPUT|SELECT|TEXTAREA/.test((e.target as HTMLElement).tagName)
      )
        return;
      const k = e.key.toLowerCase();
      secret.current = (secret.current + k).slice(-5);
      if (secret.current === "ayush") act("power");
      if (k === "d" || k === "r")
        update({
          mode:
            k === "d" && !dev
              ? "Developer"
              : k === "r" && !pro
                ? "Recruiter"
                : "Kestrel",
        });
      if (k === "f") update({ focus: !pref.focus });
      if (k === "t") theme();
      if (k === "`") open("terminal");
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  const logo = (
    <button
      className="logo"
      onClick={() => {
        go(0);
        if (++clicks.current % 5 === 0) {
          replay((n) => n + 1);
          show("Nano particles online");
        }
      }}
    >
      Ayush<span>.dev</span>
    </button>
  );
  const themeBtn = (
    <button
      className="icon"
      onClick={theme}
      aria-label={day ? "Night mode" : "Day mode"}
    >
      {day ? <Moon /> : <Sun />}
    </button>
  );
  const nav = sections.map(
    (s, i) =>
      i !== 6 &&
      i !== 7 && (
        <button
          key={s}
          aria-current={(dev ? file : active) === i ? "page" : undefined}
          onClick={() => go(i)}
        >
          {s}
        </button>
      ),
  );
  const intro = (
    <div className="intro">
      <div className="eyebrow">
        <i /> Software Developer
      </div>
      <h1 key={iteration}>
        {still || dev ? (
          p.name
        ) : (
          <>
            {" "}
            <Trace text={p.name.split(" ")[0]} /> <br />
            <Trace text={p.name.split(" ").slice(1).join(" ")} />
          </>
        )}
        <span>.</span>
      </h1>
      <p>
        Computer Science Engineering student building full-stack applications
        and exploring AI and machine learning.
      </p>
      <div className="actions row">
        <button className="btn primary" onClick={() => go(3)}>
          View Projects <ArrowUpRight />
        </button>
        <button className="btn" onClick={() => go(7)}>
          Get in touch <Send size={17} />
        </button>
      </div>
      <Socials />
      {pro && (
        <button className="btn" onClick={() => print()}>
          <Printer /> Print / PDF
        </button>
      )}
    </div>
  );
  const pages = [
    intro,
    <About />,
    <Skills />,
    <Projects key={String(pro)} simple={pro} />,
    <Certificates />,
    <Education />,
    <Github />,
    <Contact />,
  ];
  const assistantActions = [
    "about",
    "projects",
    "skills",
    "certificates",
    "contact",
  ];
  return (
    <MotionConfig reducedMotion={still ? "always" : "user"}>
      <div
        className={[
          "app",
          day ? "day" : "",
          pref.theme === "Sakura" ? "sakura" : "",
          still ? "still" : "",
          pref.focus ? "focus" : "",
          pro ? "pro" : "",
          dev ? "dev" : "",
          !pref.character ? "nochar" : "",
          effect,
        ].join(" ")}
        style={
          {
            "--accent": pref.accent,
            "--speed": 1.65 - pref.intensity * 0.01,
          } as React.CSSProperties
        }
        onPointerMove={(e) => {
          if (cursor.current)
            cursor.current.style.transform =
              "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
          const el = (e.target as HTMLElement).closest<HTMLElement>(
            ".actions .btn",
          );
          if (el && !still) {
            const r = el.getBoundingClientRect();
            el.style.translate =
              (e.clientX - r.left - r.width / 2) * 0.045 +
              "px " +
              (e.clientY - r.top - r.height / 2) * 0.09 +
              "px";
          }
        }}
        onPointerOut={(e) => {
          const el = (e.target as HTMLElement).closest<HTMLElement>(
            ".actions .btn",
          );
          if (el) el.style.translate = "";
        }}
      >
        {pref.cursor && !still && !dev && (
          <Dust day={day} level={pref.intensity} />
        )}
        {!dev && !pro && pref.character && (
          <Field
            clock={clock}
            key={iteration}
            still={still}
            level={pref.intensity}
            weather={pref.weather}
          />
        )}
        {!dev && !still && pref.character && (
          <Assembly key={"assembly" + iteration} clock={clock} />
        )}
        <header>
          {logo}
          {!dev && <nav className={menu ? "show" : ""}>{nav}</nav>}
          <div className="row navend">
            {(dev || pro) && (
              <button
                className="btn"
                onClick={() => update({ mode: "Kestrel" })}
              >
                <Sparkles />
                Nano Mode
              </button>
            )}
            {themeBtn}
            {!dev && (
              <button className="btn talk" onClick={() => go(7)}>
                Let’s Talk
                <ArrowUpRight />
              </button>
            )}
            {!dev && (
              <button
                aria-expanded={menu}
                className="hamb icon"
                aria-label="Navigation menu"
                onClick={() => toggle(!menu)}
              >
                {menu ? <X /> : <Menu />}
              </button>
            )}
          </div>
          <div ref={progress} className="progress" />
        </header>
        {dev ? (
          <Developer
            file={file}
            open={select}
            act={act}
            content={pages[file]}
            theme={themeBtn}
          />
        ) : (
          <>
            <main>
              <section id="Home">
                {intro}
                {!pro && (
                  <>
                    <div className="stage" aria-hidden />
                    <div className="strip">
                      <button
                        disabled={pref.focus}
                        aria-pressed={sound}
                        onClick={() => audio(!sound)}
                      >
                        <AudioLines size={20} />
                        Sound {sound && !pref.focus ? "on" : "off"}
                      </button>
                      <button className="explore" onClick={() => go(1)}>
                        <ArrowDown size={16} /> Scroll to explore
                      </button>
                      {pref.character && !still && (
                        <button
                          className="replay"
                          onClick={() => {
                            window.scrollTo({ top: 0, behavior: "instant" });
                            replay((n) => n + 1);
                          }}
                        >
                          <RotateCcw size={15} /> Replay intro
                        </button>
                      )}
                    </div>
                  </>
                )}
              </section>
              {pages.slice(1).map((view, j) => (
                <section key={j} id={sections[j + 1]} className="page">
                  <div className="bar">
                    <h2>
                      {still
                        ? headings[j + 1]
                        : headings[j + 1].split(" ").map((word, k) => (
                            <React.Fragment key={k}>
                              <Trace text={word} />{" "}
                            </React.Fragment>
                          ))}
                    </h2>
                  </div>
                  {view}
                </section>
              ))}
            </main>
            <footer>
              {logo}
              <p>Turning coffee into code and ideas into reality.</p>
              <div className="row">{nav}</div>
              <Socials />
              <p>
                © {new Date().getFullYear()} {p.name}
              </p>
            </footer>
          </>
        )}
        <div className={"dock " + (active === 0 ? "homeDock" : "")}>
          {!pro && !dev && pref.assistant && (
            <button
              aria-label="Portfolio guide"
              title="Portfolio guide"
              onClick={() => chat(!assistant)}
            >
              <Scan />
            </button>
          )}
          {active > 0 && !dev && (
            <button
              title="Back to top"
              aria-label="Back to top"
              onClick={() => go(0)}
            >
              <ChevronsUp />
            </button>
          )}
          <button
            title="Terminal"
            aria-label="Open terminal"
            onClick={() => open("terminal")}
          >
            <TerminalSquare />
          </button>
          <button
            aria-label="Settings"
            title="Settings"
            onClick={() => open("settings")}
          >
            <Settings2 />
          </button>
        </div>
        {assistant && !pro && !dev && pref.assistant && (
          <div className="assistant panel">
            <div className="bar">
              <strong>Portfolio guide</strong>
              <div className="row">
                <button
                  aria-label="Mute assistant"
                  aria-pressed={pref.quiet}
                  onClick={() => update({ quiet: !pref.quiet })}
                >
                  {pref.quiet ? <VolumeX /> : <Volume2 />}
                </button>
                <button aria-label="Minimize" onClick={() => chat(false)}>
                  <Minus />
                </button>
                <button
                  aria-label="Hide assistant"
                  onClick={() => {
                    chat(false);
                    update({ assistant: false });
                  }}
                >
                  <X />
                </button>
              </div>
            </div>
            {!pref.quiet && <p>{tips[active]}</p>}
            <button
              className="nextStop"
              onClick={() => go((active + 1) % sections.length)}
            >
              {active === 7 ? "Back to Home" : "Next · " + sections[active + 1]}
            </button>
            {assistantActions.map((v, i) => (
              <button key={v} onClick={() => act(v)}>
                {
                  [
                    "Tell me about Ayush",
                    "Show projects",
                    "Show technical skills",
                    "Show certificates",
                    "Contact Ayush",
                  ][i]
                }
              </button>
            ))}
          </div>
        )}
        {panel && panel !== "room" && (
          <Dialog
            key={panel}
            title={
              panel === "terminal"
                ? "Terminal"
                : panel === "settings"
                  ? "Preferences"
                  : panel === "weather"
                    ? "Weather"
                    : ["Python workspace", "Web preview", "Project dashboard"][
                        +panel.slice(-1)
                      ]
            }
            close={() => open("")}
          >
            {panel === "terminal" ? (
              <Terminal act={act} />
            ) : panel === "settings" ? (
              <Settings {...{ pref, update, sound, audio }} />
            ) : panel === "weather" ? (
              <div className="row tabs">
                {weather.map((w) => (
                  <button
                    key={w}
                    aria-pressed={pref.weather === w}
                    onClick={() => {
                      update({ weather: w });
                      open("");
                    }}
                  >
                    {w}
                  </button>
                ))}
              </div>
            ) : (
              <Monitor i={+panel.slice(-1)} act={act} />
            )}
          </Dialog>
        )}
        {effect && effect !== "wave" && (
          <div className="effect" onClick={() => fx("")}>
            {effect === "matrix" && !still && <Matrix />}
            <button className="btn">
              {["coffee", "sleep", "hello"].includes(effect) && (
                <Portrait
                  i={effect === "coffee" ? 4 : effect === "sleep" ? 5 : 6}
                />
              )}
              {{
                cat: "Meow! ✨",
                power: "⚡ Ayush powered up!",
                hello: "Hey! Welcome to my digital world.",
                sleep: "Zzz… Wake up",
                coffee: "Coffee break",
                matrix: "Exit Matrix",
              }[effect] || effect}
              <X />
            </button>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
