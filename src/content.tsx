import { Sculpture } from "./Sculpture";
import { useState, useEffect, useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Download,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Trophy,
  X,
  Copy,
  Send,
  Code2,
  Layers,
  LayoutGrid,
  ExternalLink,
} from "lucide-react";
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaPython,
  FaJava,
  FaReact,
  FaDatabase,
  FaLinux,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
  FaJs,
} from "react-icons/fa";
import {
  SiLeetcode,
  SiDjango,
  SiFlask,
  SiTailwindcss,
  SiNumpy,
  SiPandas,
  SiOpencv,
  SiScikitlearn,
  SiPostgresql,
  SiSqlite,
  SiJupyter,
  SiC,
  SiMysql,
} from "react-icons/si";
import { Mail } from "lucide-react";
import {
  person as p,
  projects,
  skills,
  descriptions,
  filters,
  learning,
  certificates,
  categories,
  historyItems,
  featuredRepos,
  type Project,
} from "./data";
export function Dialog({
  children,
  close,
  title,
  wide = false,
}: {
  children: ReactNode;
  close: () => void;
  title: string;
  wide?: boolean;
}) {
  const d = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    let el = d.current!;
    el.showModal();
    el.querySelector<HTMLInputElement>(".shell input")?.focus();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={d}
      aria-label={title}
      className={wide ? "wide" : ""}
      onCancel={close}
      onClick={(e) => {
        if (e.target === d.current) close();
      }}
    >
      <div className="inside">
        <div className="bar">
          <strong>{title}</strong>
          <button aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function Socials() {
  return (
    <div className="socials">
      {[
        p.github && "https://github.com/" + p.github,
        p.linkedin,
        p.instagram,
        p.email && "mailto:" + p.email,
        p.leetcode,
      ].map((url, i) => {
        const Icon = [FaGithub, FaLinkedinIn, FaInstagram, Mail, SiLeetcode][i];
        return url ? (
          <a
            key={i}
            aria-label={
              ["GitHub", "LinkedIn", "Instagram", "Email", "LeetCode"][i]
            }
            href={url}
            target="_blank"
            rel="noreferrer"
          >
            <Icon />
          </a>
        ) : null;
      })}
    </div>
  );
}
export function Portrait({ i }: { i: number }) {
  return (
    <div className="emblem">
      <img alt="Particle motif" src="/particle.svg" />
    </div>
  );
}
export function About() {
  const [key, set] = useState("profile");
  const info: Record<string, any> = {
    profile: {
      name: p.name,
      class: p.roles[0],
      specialization: p.specialization,
      location: p.location,
      education: "B.Tech CSE",
      status: p.status,
    },
    interests: p.interests,
  };
  return (
    <div className="split">
      <div>
        <div className="row">
          <div>
            <h3>{p.name}</h3>
            <p>{p.location}</p>
            <span className="mint">● {p.status}</span>
          </div>
        </div>
        <p>{p.about}</p>
        <Tags values={p.interests} />
      </div>
      <div className="panel console">
        <div className="row">
          <span className="lights">● ● ●</span>ayush.js
        </div>
        <Tabs choices={Object.keys(info)} value={key} set={set} />
        <pre>
          const {key} = {JSON.stringify(info[key], null, 2)}
        </pre>
      </div>
    </div>
  );
}
function Tags({ values }: { values: string[] }) {
  return (
    <div className="row tags">
      {values.map((v) => (
        <span key={v}>{v}</span>
      ))}
    </div>
  );
}
function Tabs({
  choices,
  value,
  set,
}: {
  choices: string[];
  value: string;
  set: (v: string) => void;
}) {
  return (
    <div className="row tabs">
      {choices.map((c) => (
        <button key={c} aria-pressed={value === c} onClick={() => set(c)}>
          {c}
        </button>
      ))}
    </div>
  );
}
const icons = [
  FaPython,
  FaJava,
  SiC,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  SiTailwindcss,
  SiDjango,
  SiFlask,
  Code2,
  SiMysql,
  SiSqlite,
  SiPostgresql,
  Layers,
  SiOpencv,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  FaGitAlt,
  FaGithub,
  Code2,
  FaLinux,
  SiJupyter,
  Layers,
  Code2,
  Layers,
  FaDatabase,
  Code2,
];
const names = [...new Set(Object.values(skills).join("|").split("|"))];
export function Skills() {
  const [category, set] = useState("All"),
    [active, choose] = useState("");
  return (
    <>
      <Tabs
        choices={["All", ...Object.keys(skills)]}
        value={category}
        set={set}
      />
      <div className="tree">
        {Object.entries({
          ...skills,
          "Currently learning": learning.join("|"),
        }).map(([k, list]) =>
          category === "All" || category === k ? (
            <div className="branch" key={k}>
              <strong>{k}</strong>
              <div className="row">
                {list
                  .split("|")
                  .filter(
                    (n) =>
                      n &&
                      (k === "Currently learning" || !learning.includes(n)),
                  )
                  .map((n) => {
                    let i = names.indexOf(n),
                      Icon = icons[i] || Code2;
                    return (
                      <button
                        key={n}
                        className="btn"
                        aria-expanded={active === k + n}
                        title={descriptions[i]}
                        onClick={() => choose(active === k + n ? "" : k + n)}
                      >
                        <Icon />
                        {n}
                        {active === k + n && (
                          <small>
                            {descriptions[i] || "Currently learning"}
                          </small>
                        )}
                      </button>
                    );
                  })}
                {!list && <p>Learning list coming soon.</p>}
              </div>
            </div>
          ) : null,
        )}
      </div>
    </>
  );
}
function Links({ item }: { item: Project }) {
  return (
    <>
      {item.repo && (
        <a className="btn" href={item.repo}>
          <FaGithub />
          Repository
        </a>
      )}
      {item.demo && (
        <a className="btn" href={item.demo}>
          <ExternalLink />
          Live demo
        </a>
      )}
    </>
  );
}
export function Projects({ simple = false }) {
  const [filter, set] = useState("All"),
    [selected, select] = useState<Project>(),
    [grid, toggle] = useState(simple),
    [screen, show] = useState("");
  return (
    <>
      <div className="bar">
        <p>From ideas to real-world solutions.</p>
        <button className="btn" onClick={() => toggle(!grid)}>
          {grid ? <Layers /> : <LayoutGrid />}
          {grid ? "Mission view" : "Professional grid"}
        </button>
      </div>
      <Tabs choices={filters} value={filter} set={set} />
      <div className={"cards " + (grid ? "plain" : "")}>
        {projects.map((item, i) =>
          filter === "All" ||
          item.categories.includes(filters.indexOf(filter)) ? (
            <motion.article
              layout="position"
              className="card"
              key={item.title}
              onPointerMove={(e) => {
                if (e.pointerType === "mouse" && !grid) {
                  const el = e.currentTarget;
                  el.style.setProperty(
                    "--tilt",
                    ((e.clientX - el.getBoundingClientRect().left) /
                      el.clientWidth -
                      0.5) *
                      7 +
                      "deg",
                  );
                }
              }}
            >
              {!grid && <Sculpture index={i} />}
              <div className="pad">
                <small>
                  {!grid && "MISSION 0" + (i + 1) + " / "}
                  {filters[item.categories[0]]}
                </small>
                <h3>{item.title}</h3>
                {item.status && (
                  <div className="statusLabel">{item.status}</div>
                )}
                <p>{item.description}</p>
                <Tags values={item.tech.split(", ")} />
                <div className="row">
                  <button className="btn" onClick={() => select(item)}>
                    View details
                  </button>
                  <Links item={item} />
                </div>
              </div>
            </motion.article>
          ) : null,
        )}
      </div>
      {selected && (
        <Dialog title="Project details" close={() => select(undefined)}>
          <img
            className="banner"
            src={"/cover" + projects.indexOf(selected) + ".webp"}
            alt="Project concept art"
          />
          <h3>{selected.title}</h3>
          <p>{selected.description}</p>
          <Tags values={selected.tech.split(", ")} />
          <p>Status · {selected.status || "Not specified"}</p>
          {[selected.features, selected.plans].map(
            (l, i) =>
              l && (
                <div key={i}>
                  <strong>{i ? "Planned features" : "Features"}</strong>
                  {l.map((v) => (
                    <p key={v}>· {v}</p>
                  ))}
                </div>
              ),
          )}
          {[selected.challenge, selected.solution, selected.future].map(
            (t, i) =>
              t && (
                <p key={i}>
                  {["Challenge", "Solution", "Future improvements"][i]} · {t}
                </p>
              ),
          )}
          {selected.screens?.map((s) => (
            <button key={s} onClick={() => show(s)}>
              <img src={s} alt="Expand screenshot" />
            </button>
          ))}
          <Links item={selected} />
          {screen && (
            <Dialog wide title="Screenshot" close={() => show("")}>
              <img src={screen} alt="Project screenshot" />
            </Dialog>
          )}
        </Dialog>
      )}
    </>
  );
}
export function Certificates() {
  const [query, search] = useState(""),
    [filter, set] = useState("All"),
    [idx, select] = useState(-1),
    [zoom, scale] = useState(1);
  const items = certificates.filter(
      (c) =>
        (filter === "All" || filter === c.category) &&
        (c.name + c.issuer).toLowerCase().includes(query.toLowerCase()),
    ),
    c = items[idx];
  function move(step: number) {
    select((idx + step + items.length) % items.length);
    scale(1);
  }
  return (
    <>
      <input
        type="search"
        aria-label="Search certificates"
        placeholder="Search certificates"
        value={query}
        onChange={(e) => search(e.target.value)}
      />
      <Tabs choices={categories} value={filter} set={set} />
      <div className="cards achievements">
        {items.map((v, i) => (
          <article className="card" key={v.name}>
            <img src={v.image} alt={v.name} />
            <div className="pad">
              {v.logo && <img width="42" src={v.logo} alt="" />}
              <h3>{v.name}</h3>
              <p>
                {v.issuer} · {v.date}
              </p>
              <p>{v.id}</p>
              <button
                className="btn"
                onClick={() => {
                  select(i);
                  scale(1);
                }}
              >
                View certificate
              </button>{" "}
              {v.verify && <a href={v.verify}>Verify credential</a>}{" "}
              <a download href={v.file || v.image}>
                Download
              </a>
            </div>
          </article>
        ))}
      </div>
      {!items.length && (
        <div className="panel empty">
          <Trophy />
          <h3>
            {certificates.length
              ? "No matching certificates"
              : "Certificate gallery"}
          </h3>
          <p>
            {certificates.length
              ? "Try another category or search."
              : "No certificates published yet."}
          </p>
        </div>
      )}
      {c && (
        <Dialog title={c.name} wide close={() => select(-1)}>
          <div className="row">
            {[ChevronLeft, ZoomOut, ZoomIn, ChevronRight].map((Icon, i) => (
              <button
                className="btn"
                key={i}
                aria-label={["Previous", "Zoom out", "Zoom in", "Next"][i]}
                onClick={() =>
                  [
                    () => move(-1),
                    () => scale(Math.max(0.5, zoom - 0.25)),
                    () => scale(Math.min(4, zoom + 0.25)),
                    () => move(1),
                  ][i]()
                }
              >
                <Icon />
              </button>
            ))}
          </div>
          <div className="viewer">
            <img
              alt={c.name}
              style={{ width: zoom * 100 + "%", maxWidth: "none" }}
              src={c.image}
            />
          </div>
        </Dialog>
      )}
    </>
  );
}
export function Education() {
  return (
    <div className="timeline">
      {historyItems.map((h) => (
        <motion.article
          initial={{ opacity: 0.4 }}
          whileInView={{ opacity: 1 }}
          key={h.title}
        >
          <h3>{h.title}</h3>
          <p>{h.organization}</p>
          <small>{h.details}</small>
        </motion.article>
      ))}
    </div>
  );
}
export function Github() {
  const [data, set] = useState<any>(),
    [tries, retry] = useState(0);
  useEffect(() => {
    if (!p.github) return;
    const ctl = new AbortController();
    async function get(path: string) {
      const r = await fetch(
        path.startsWith("https")
          ? path
          : "https://api.github.com/users/" + p.github + path,
        { signal: AbortSignal.any([ctl.signal, AbortSignal.timeout(12000)]) },
      );
      if (!r.ok) throw Error();
      return r.json();
    }
    Promise.allSettled(
      [
        "",
        "/repos?sort=updated&per_page=100",
        "/events/public",
        "https://github-contributions-api.jogruber.de/v4/" +
          p.github +
          "?y=last",
      ].map(get),
    ).then((a) => {
      if (!ctl.signal.aborted)
        set(a.map((r) => (r.status === "fulfilled" ? r.value : null)));
    });
    return () => ctl.abort();
  }, [tries]);
  if (!p.github) return <p>Public GitHub activity hasn’t been linked yet.</p>;
  if (!data) return <p role="status">Loading public activity…</p>;
  const [u, r, e, c] = data,
    langs: Record<string, number> = {};
  r?.forEach((v: any) => {
    if (v.language) langs[v.language] = (langs[v.language] || 0) + 1;
  });
  return (
    <div className="panel">
      {u && (
        <a href={u.html_url}>
          {u.login} · {u.public_repos} public repositories · {u.followers}{" "}
          followers
        </a>
      )}
      {c?.contributions && (
        <div className="calendar">
          {c.contributions.map((d: any) => (
            <i
              key={d.date}
              title={d.date + " · " + d.count}
              style={{ opacity: 0.13 + d.level * 0.21 }}
            />
          ))}
        </div>
      )}
      {r && (
        <>
          <p>
            Primary languages by repository ·{" "}
            {Object.entries(langs)
              .sort((a, b) => b[1] - a[1])
              .map(([l, n]) => l + " (" + n + ")")
              .join(", ")}
          </p>
          <h3>
            {featuredRepos.length ? "Featured" : "Recently updated"}{" "}
            repositories
          </h3>
          {r
            .filter(
              (v: any) =>
                !featuredRepos.length || featuredRepos.includes(v.name),
            )
            .slice(0, 6)
            .map((v: any) => (
              <a className="btn" key={v.id} href={v.html_url}>
                {v.name}
              </a>
            ))}
        </>
      )}
      {e?.slice(0, 4).map((v: any) => (
        <p key={v.id}>
          {v.type} · {v.repo.name} · {v.created_at.slice(0, 10)}
        </p>
      ))}
      {data.includes(null) && (
        <button
          className="btn"
          onClick={() => {
            set(null);
            retry(tries + 1);
          }}
        >
          Some data unavailable · Retry
        </button>
      )}
    </div>
  );
}
export function Contact() {
  const [msg, set] = useState(""),
    [busy, wait] = useState(false);
  return (
    <div className="split">
      <div>
        <h3>{p.name}</h3>
        <p>{p.location}</p>
        <Socials />
        {p.email && (
          <button
            className="btn"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(p.email);
                set("Email copied.");
              } catch {
                set(p.email);
              }
            }}
          >
            <Copy />
            {p.email}
          </button>
        )}
      </div>
      <form
        className="panel"
        onSubmit={async (e) => {
          e.preventDefault();
          let form = e.currentTarget,
            fd = new FormData(form);
          if ([...fd.values()].some((v) => !String(v).trim()))
            return set("Please complete every field.");
          if (!p.form) {
            if (p.email) {
              location.href =
                "mailto:" +
                p.email +
                "?subject=" +
                encodeURIComponent(String(fd.get("subject"))) +
                "&body=" +
                encodeURIComponent(
                  fd.get("message") +
                    "\n" +
                    fd.get("name") +
                    " · " +
                    fd.get("email"),
                );
              set("Finish sending in your email app.");
            } else {
              let a = document.createElement("a");
              a.href = URL.createObjectURL(
                new Blob([[...fd.values()].join("\n")], { type: "text/plain" }),
              );
              a.download = "message-for-ayush.txt";
              a.click();
              set("Draft saved locally. No message was sent.");
            }
            return;
          }
          wait(true);
          try {
            let r = await fetch("https://formspree.io/f/" + p.form, {
              method: "POST",
              headers: { Accept: "application/json" },
              body: fd,
              signal: AbortSignal.timeout(15000),
            });
            if (!r.ok) throw Error();
            form.reset();
            set("Message sent. Thank you!");
          } catch {
            set("Delivery failed. Please try again.");
          } finally {
            wait(false);
          }
        }}
      >
        {["Name", "Email", "Subject", "Message"].map((v, i) => (
          <label key={v}>
            {v}
            {i === 3 ? (
              <textarea required rows={4} name="message" />
            ) : (
              <input
                required
                type={i === 1 ? "email" : "text"}
                name={v.toLowerCase()}
              />
            )}
          </label>
        ))}
        {!p.form && !p.email && (
          <p>
            Email delivery isn’t connected yet. You can save a draft on this
            device.
          </p>
        )}
        <button className="btn primary" aria-busy={busy} disabled={busy}>
          <Send />
          {busy
            ? "Sending…"
            : p.form
              ? "Send Message"
              : p.email
                ? "Open email app"
                : "Save draft"}
        </button>
        <p role="status">{msg}</p>
      </form>
    </div>
  );
}
