"use client";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Pause, Play, ChevronRight } from "lucide-react";

import { Atmosphere } from "./atmosphere";
import { compact, phrases } from "@/content/portfolio";
const Motion = createContext({ enabled: false, toggle: () => {} });
export function MotionProvider({ children }: { children: ReactNode }) {
  const [enabled, set] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => {
      let paused = false;
      try {
        paused = localStorage.motion === "paused";
      } catch {}
      set(!media.matches && !paused);
    };
    read();
    media.addEventListener("change", read);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("entered");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -5% 0px" },
    );
    document
      .querySelectorAll(
        ".eyebrow,.highlights a,.job,.skill,.school,#certifications article,#notes details,.split,.story,.reader article>div,.metrics b,.case .row",
      )
      .forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      media.removeEventListener("change", read);
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.motion = enabled ? "on" : "off";
  }, [enabled]);
  function toggle() {
    set(!enabled);
    try {
      if (enabled) localStorage.motion = "paused";
      else localStorage.removeItem("motion");
    } catch {}
  }
  return (
    <Motion.Provider value={{ enabled, toggle }}>
      <Atmosphere enabled={enabled} />
      {children}
    </Motion.Provider>
  );
}
export function MotionButton() {
  const { enabled, toggle } = useContext(Motion);
  const label = enabled ? "Pause animations" : "Play animations";
  return (
    <button
      className="motion-button"
      title={label}
      aria-label={label}
      onClick={toggle}
    >
      {enabled ? <Pause /> : <Play />} {label}
    </button>
  );
}
export function useVisibleMotion(threshold = 0.18) {
  const { enabled } = useContext(Motion);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, set] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let inView = false;
    const update = () => set(inView && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting && entry.intersectionRatio >= threshold;
        update();
      },
      { threshold },
    );
    observer.observe(node);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [threshold]);
  return { ref, running: enabled && visible, enabled };
}

export function TypeLine() {
  const { ref, running, enabled } = useVisibleMotion();
  const [index, advance] = useState(0);
  const [length, write] = useState(0);
  const [short, setShort] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(max-width:760px)");
    function change() {
      setShort(mq.matches);
      advance(0);
      write(0);
    }
    change();
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, []);
  const lines = short ? compact.phrases : phrases;
  const line = lines[index % lines.length];
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => {
        if (length === line.length) {
          advance((i) => (i + 1) % lines.length);
          write(0);
        } else write((n) => n + 1);
      },
      length === line.length ? (short ? 3150 : 2200) : short ? 85 : 68,
    );
    return () => clearTimeout(timer);
  }, [running, length, line, short, lines]);
  return (
    <div ref={ref} className="typing" aria-hidden="true">
      <ChevronRight size={17} />
      {enabled ? line.slice(0, length) : line}
      <i />
    </div>
  );
}
const stack = [
  "Python",
  "LangGraph",
  "FastAPI",
  "PyTorch",
  "ChromaDB",
  "MLflow",
  "Docker",
  "Optuna",
  "Pydantic",
  "MongoDB",
  "React",
];
export function StackRibbon() {
  const { ref, running } = useVisibleMotion();
  return (
    <div ref={ref} data-running={running} className="ribbon" aria-hidden="true">
      <div>
        {[0, 1].map((k) => (
          <div key={k}>
            {stack.map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
const captions = [
  [
    "Retrieve source pages",
    "Check the cited page",
    "Flag unsupported references",
  ],
  [
    "Extract invoice fields",
    "Validate the arithmetic",
    "Route unresolved errors to review",
  ],
  [
    "Compare three models",
    "Rank by validation ROC-AUC",
    "CatBoost leads this comparison",
  ],
  ["Evaluate Adam", "Compare SGD with EMA", "Check the dynamic learning rate"],
];
export function Scene({ i, children }: { i: number; children: ReactNode }) {
  const { ref, running, enabled } = useVisibleMotion();
  const [step, set] = useState(0);
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => set((n) => (n + 1) % 3), 2800);
    return () => clearInterval(timer);
  }, [running]);
  return (
    <div
      ref={ref}
      className="art scene"
      style={{ viewTransitionName: "art-" + i }}
      data-stage={enabled ? step : 2}
      data-running={running}
    >
      {children}
      <div className="caption" aria-hidden="true">
        <span key={step}>{captions[i][enabled ? step : 2]}</span>
        <div>
          {[0, 1, 2].map((k) => (
            <i key={k} />
          ))}
        </div>
      </div>
    </div>
  );
}
export function Walkthrough({
  steps,
  explain,
}: {
  steps: string[];
  explain: string[];
}) {
  const { ref, running, enabled } = useVisibleMotion();
  const [selected, set] = useState(0);
  const [auto, play] = useState(true);
  useEffect(() => {
    if (!auto || !running) return;
    const timer = setTimeout(() => {
      if (selected === steps.length - 1) play(false);
      else set(selected + 1);
    }, 4800);
    return () => clearTimeout(timer);
  }, [auto, running, selected, steps.length]);
  return (
    <div ref={ref} className="flow">
      <div>
        {steps.map((s, i) => (
          <button
            key={s}
            className={auto && running && i === selected ? "advancing" : ""}
            aria-pressed={selected === i}
            onClick={() => {
              play(false);
              set(i);
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <section className="flow-caption">
        {enabled && (
          <button
            onClick={() => {
              if (!auto && selected === steps.length - 1) set(0);
              play(!auto);
            }}
            aria-label={auto ? "Pause walkthrough" : "Play walkthrough"}
            title={auto ? "Pause walkthrough" : "Play walkthrough"}
          >
            {auto ? <Pause /> : <Play />}
          </button>
        )}
        <p aria-live={auto ? "off" : "polite"} key={selected}>
          {explain[selected]}
        </p>
      </section>
    </div>
  );
}
