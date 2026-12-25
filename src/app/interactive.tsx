"use client";
import { useRef, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Sun,
  Check,
  Moon,
  Search,
  Mail,
  Download,
  Menu,
  X,
  Copy,
  ArrowUpRight,
} from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { gmail, profile as p } from "@/content/profile";

import { MotionButton } from "./motion";
export { Walkthrough as Flow } from "./motion";
export function ResumeLink({
  compact = false,
  onClick,
}: {
  compact?: boolean;
  onClick?: () => void;
}) {
  if (!p.resume) return null;
  return (
    <a
      className="resume"
      href={p.resume}
      download
      onClick={onClick}
      aria-label="Download résumé (PDF)"
      title="Download résumé (PDF)"
    >
      <Download aria-hidden="true" />
      {compact ? "Résumé" : "Download Résumé"}
    </a>
  );
}

export function Social() {
  return (
    <div className="social flex items-center gap-4">
      {[FaLinkedin, FaGithub, Mail].map((Icon, i) => {
        const name = ["LinkedIn", "GitHub", "Email"][i];
        return (
          <a
            key={i}
            href={i === 2 ? gmail() : p.social[i]}
            target="_blank"
            rel="noopener noreferrer"
            title={name}
            aria-label={name}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}

const nav = ["Experience", "Projects", "About", "Notes", "Contact"];
const links = [
  ...["Home", ...nav, "Research", "Skills", "Education", "Certifications"].map(
    (n) => [n, "/#" + (n === "Home" ? "top" : n.toLowerCase())],
  ),
  ...p.projects.map((x) => [x.name, "/projects/" + x.slug]),
];
export function Disclosure({
  title,
  target,
  initial = false,
}: {
  title: string;
  target: string;
  initial?: boolean;
}) {
  const [expanded, setExpanded] = useState(initial);
  return (
    <button
      type="button"
      className="phone disclosure"
      aria-expanded={expanded}
      aria-controls={target}
      onClick={() => setExpanded(!expanded)}
    >
      {title}
      <span aria-hidden>{expanded ? "−" : "+"}</span>
    </button>
  );
}
const sections = [
  "Experience",
  "Projects",
  "Research",
  "Skills",
  "About",
  "Education",
  "Certifications",
  "Notes",
  "Contact",
];
export function Header() {
  const drawer = useRef<HTMLDialogElement>(null);
  function menu() {
    if (
      !matchMedia("(max-width:760px), (max-width:960px) and (max-height:500px)")
        .matches
    ) {
      open();
      return;
    }
    drawer.current?.showModal();
    drawer.current?.querySelector("button")?.focus({ preventScroll: true });
  }
  const path = usePathname(),
    modal = useRef<HTMLDialogElement>(null),
    bar = useRef<HTMLDivElement>(null);
  const [active, set] = useState(""),
    [q, query] = useState(""),
    [idx, index] = useState(0);
  const filtered = links.filter(([n]) =>
    n.toLowerCase().includes(q.toLowerCase()),
  );
  function open() {
    query("");
    index(0);
    modal.current?.showModal();
    modal.current?.querySelector("input")?.focus();
  }
  function theme() {
    let root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.theme = root.dataset.theme;
    } catch {}
  }
  useEffect(() => {
    let frame = 0;
    const mobile = matchMedia(
      "(max-width:760px), (max-width:960px) and (max-height:500px)",
    );
    const navItems = document.querySelectorAll<HTMLElement>(".head nav a");
    const nodes = nav.map((n) => document.getElementById(n.toLowerCase()));
    const marker = document.querySelector<HTMLElement>(".nav-slider");
    function update() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function render() {
      frame = 0;
      if (!mobile.matches && drawer.current?.open) drawer.current.close();
      let current = path === "/" ? "" : "Projects";
      for (const [i, n] of nav.entries()) {
        const node = nodes[i];
        if (!node) continue;
        if (node.getBoundingClientRect().top >= innerHeight * 0.35) break;
        current = n;
      }
      const range = document.documentElement.scrollHeight - innerHeight;
      if (range - scrollY < 3 && path === "/") current = "Contact";
      set(current);
      const item = navItems[nav.indexOf(current)];
      const offset =
        !mobile.matches && item
          ? item.offsetLeft + item.offsetWidth / 2 - 12
          : 0;
      const ratio = scrollY / Math.max(1, range);
      if (marker && !mobile.matches) {
        marker.style.opacity = item ? "1" : "0";
        marker.style.transform = "translateX(" + offset + "px)";
      }
      if (bar.current) bar.current.style.transform = "scaleX(" + ratio + ")";
    }
    function shortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (drawer.current?.open) drawer.current.close();
        if (modal.current?.open) modal.current.close();
        else open();
      }
    }
    function hash() {
      const el = document.getElementById(location.hash.slice(1));
      if (el instanceof HTMLDetailsElement) el.open = true;
    }
    function expand(e: Event) {
      const note = e.target;
      if (
        !mobile.matches ||
        !(note instanceof HTMLDetailsElement) ||
        !note.open ||
        !note.matches("#notes details")
      )
        return;
      document
        .querySelectorAll<HTMLDetailsElement>("#notes details[open]")
        .forEach((other) => {
          if (note !== other) other.open = false;
        });
      const alignHeading = () => {
        if (note.open && note.getBoundingClientRect().top < 65)
          note.scrollIntoView({ block: "start", behavior: "instant" });
      };
      alignHeading();
      if (document.documentElement.dataset.motion === "on")
        window.setTimeout(alignHeading, 310);
    }
    document.addEventListener("toggle", expand, true);
    addEventListener("resize", update);
    document.fonts.ready.then(update);
    hash();
    update();
    addEventListener("scroll", update);
    addEventListener("hashchange", hash);
    addEventListener("keydown", shortcut);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("toggle", expand, true);
      removeEventListener("resize", update);
      removeEventListener("scroll", update);
      removeEventListener("hashchange", hash);
      removeEventListener("keydown", shortcut);
    };
  }, [path]);
  return (
    <header>
      <div className="wrap head">
        <a
          className="logo"
          href="/#top"
          aria-label="RR. Rajaraman Rajagopalan home"
        >
          RR<span>.</span>
        </a>
        <nav>
          <i className="nav-slider" aria-hidden="true" />
          {nav.map((n) => (
            <a
              key={n}
              aria-current={active === n ? "location" : undefined}
              href={"/#" + n.toLowerCase()}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ResumeLink compact />
          <button
            onClick={menu}
            aria-label="Open navigation and search"
            title="Search (Ctrl / ⌘ K)"
          >
            <Search className="search" />
            <Menu className="hamb" />
          </button>
          <button
            aria-label="Switch color theme"
            title="Switch color theme"
            onClick={theme}
          >
            <Sun className="sun" />
            <Moon className="moon" />
          </button>
        </div>
      </div>
      <div className="progress" ref={bar} />
      <dialog
        ref={drawer}
        className="drawer"
        aria-label="Portfolio menu"
        onClick={(e) => {
          if (e.target === drawer.current) drawer.current.close();
        }}
      >
        <div>
          <div className="between">
            <a
              href="/#top"
              className="logo"
              onClick={() => drawer.current?.close()}
            >
              RR<span>.</span>
            </a>
            <button
              aria-label="Close menu"
              onClick={() => drawer.current?.close()}
            >
              <X />
            </button>
          </div>
          <ResumeLink onClick={() => drawer.current?.close()} />
          <div className="drawer-links">
            {sections.map((n) => (
              <a
                key={n}
                href={"/#" + n.toLowerCase()}
                onClick={() => drawer.current?.close()}
              >
                {n === "Skills" ? "Technical Skills" : n}
                <ArrowUpRight />
              </a>
            ))}
          </div>
          <button
            onClick={() => {
              drawer.current?.close();
              open();
            }}
          >
            <Search /> Search portfolio
          </button>
          <button onClick={theme}>
            <Sun className="sun" />
            <Moon className="moon" /> Switch theme
          </button>
          <MotionButton />
        </div>
      </dialog>
      <dialog
        ref={modal}
        aria-label="Navigate portfolio"
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div className="palette">
          <div className="flex gap-3">
            <input
              aria-label="Search pages"
              value={q}
              placeholder="Search sections and projects…"
              onChange={(e) => {
                query(e.target.value);
                index(0);
              }}
              onKeyDown={(e) => {
                const count = filtered.length;
                if (!count) return;
                if (["ArrowDown", "ArrowUp"].includes(e.key)) {
                  e.preventDefault();
                  let next =
                    (idx + (e.key === "ArrowDown" ? 1 : -1) + count) % count;
                  index(next);
                  modal.current
                    ?.querySelectorAll("a")
                    [next]?.scrollIntoView({ block: "nearest" });
                }
                if (e.key === "Enter")
                  modal.current?.querySelectorAll("a")[idx]?.click();
              }}
            />
            <button
              aria-label="Close navigation"
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
          </div>
          <div className="results">
            {filtered.map(([n, href], i) => (
              <a
                href={href}
                className={idx === i ? "chosen" : ""}
                onClick={() => modal.current?.close()}
                key={n}
              >
                {n}
                <ArrowUpRight />
              </a>
            ))}
            {!filtered.length && "No matching pages"}
          </div>
          <div className="between">
            <Social />
            <MotionButton />
          </div>
        </div>
      </dialog>
    </header>
  );
}

export function Contact({ ready }: { ready: boolean }) {
  const [state, set] = useState(""),
    [copy, copied] = useState("");
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (!ready) {
      const body =
        String(data.message) + "\n\n" + data.name + "\n" + data.email;
      window.open(
        gmail("Portfolio inquiry from " + data.name, body),
        "_blank",
        "noopener,noreferrer",
      );
      set("draft");
      return;
    }
    set("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok || !(await res.json()).sent) throw Error();
      form.reset();
      set("sent");
    } catch {
      set("failed");
    }
  }
  return (
    <div className="split">
      <div>
        <h2>Let’s connect.</h2>
        {p.contact.map((t) => (
          <p key={t}>{t}</p>
        ))}
        <div className="flex items-center gap-2">
          <a
            className="accent"
            href={gmail()}
            target="_blank"
            rel="noopener noreferrer"
          >
            {p.email}
          </a>
          <button
            title="Copy email"
            aria-label="Copy email"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(p.email);
                copied("Copied");
              } catch {
                copied("Select the address to copy");
              }
            }}
          >
            <Copy />
          </button>
        </div>
        <small role="status">{copy}</small>
        <div className="contact-links">
          <ResumeLink />
          <Social />
        </div>
      </div>
      <form onSubmit={send}>
        <label>
          Name
          <input required maxLength={100} name="name" placeholder="Your name" />
        </label>
        <label>
          Email
          <input
            required
            type="email"
            maxLength={254}
            name="email"
            placeholder="you@company.com"
          />
        </label>
        <input hidden tabIndex={-1} autoComplete="off" name="website" />
        <label>
          Message
          <textarea
            required
            name="message"
            maxLength={4000}
            rows={5}
            placeholder="Tell me about the opportunity…"
          />
        </label>
        <button disabled={state === "sending"} className="primary">
          {ready
            ? state === "sending"
              ? "Sending…"
              : "Send Message"
            : "Open Gmail draft"}{" "}
          {state === "sent" ? (
            <span className="sent-mark">
              <Mail />
              <Check />
            </span>
          ) : (
            <ArrowUpRight />
          )}
        </button>
        <p role="status">
          {state === "sent"
            ? "Message sent successfully. Thanks for reaching out. I’ll get back to you soon."
            : state === "failed"
              ? "Something went wrong. Please try again or email me directly at " +
                p.email +
                "."
              : !ready
                ? "Review and send your message in Gmail, or copy my address."
                : ""}
        </p>
      </form>
    </div>
  );
}

export function Chart({ kind }: { kind: "models" | "seeds" | "optimizers" }) {
  const [metric, set] = useState(1),
    ml = kind === "models",
    rows = ml ? p.chart : p[kind],
    min = ml ? 0.96 : 0,
    max = ml ? 0.975 : metric === 2 ? 10 : kind === "seeds" ? 10 : 26;
  return (
    <div className="chart" data-kind={kind}>
      <div className="flex justify-between items-center gap-2">
        {ml ? (
          "ROC-AUC   /   SYNTHETIC CV"
        ) : (
          <>
            <span>
              {metric === 1 ? "FID ↓ LOWER" : "IS ↑ HIGHER"} IS BETTER
            </span>
            <div>
              {["FID", "IS"].map((m, i) => (
                <button
                  aria-label={"Show " + m + " for " + kind}
                  key={m}
                  aria-pressed={metric === i + 1}
                  onClick={() => set(i + 1)}
                >
                  {m}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      {rows.map((r) => (
        <div key={r[0]} className="track">
          <span>{r[0]}</span>
          <div>
            <i
              style={{
                width: ((Number(r[metric]) - min) / (max - min)) * 100 + "%",
              }}
            />
          </div>
          <span>{r[metric]}</span>
        </div>
      ))}
      <div className="track">
        <span />
        <div className="flex justify-between">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      </div>
    </div>
  );
}
