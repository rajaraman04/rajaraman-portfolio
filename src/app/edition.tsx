"use client";
import { useEffect, useRef, useState } from "react";
import {
  Box,
  TriangleAlert,
  Check,
  FlaskConical,
  Lightbulb,
  ChartColumn,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { useVisibleMotion } from "./motion";
import { stories } from "@/content/portfolio";

export function EngineeringStory({ id }: { id: number }) {
  const { ref, running, enabled } = useVisibleMotion(0.55);
  const [at, select] = useState(0);
  const [manual, hold] = useState(false);
  const story = stories[id];
  const research = id === 5;
  const icons = research
    ? [Lightbulb, FlaskConical, ChartColumn]
    : [Box, TriangleAlert, Check];
  const labels = research
    ? ["Hypothesis", "Experiment", "Finding"]
    : ["What I built", "What broke", "How I fixed it"];
  useEffect(() => {
    if (!running || manual || at === 2) return;
    const timer = setTimeout(
      () => select(at + 1),
      window.matchMedia("(max-width: 760px)").matches ? 5600 : 4100,
    );
    return () => clearTimeout(timer);
  }, [at, running, manual]);
  return (
    <div
      className="sequence"
      ref={ref}
      data-step={at}
      role="group"
      aria-label={research ? "Research story" : "Engineering story"}
    >
      <div className="stages">
        {icons.map((Icon, i) => (
          <div key={i}>
            {i > 0 && (
              <span className="connector" data-lit={at >= i}>
                <ArrowRight size={16} />
              </span>
            )}
            <button
              aria-pressed={i === at}
              onClick={() => {
                select(i);
                hold(true);
              }}
            >
              <Icon size={20} />
              <span>
                <small>{labels[i]}</small>
                <strong>{story.steps[i]}</strong>
              </span>
            </button>
          </div>
        ))}
      </div>
      <div className="insight">
        <div className="frames" aria-live={manual ? "polite" : "off"}>
          {story.detail.map((text, i) => (
            <div key={i} aria-hidden={i !== at}>
              <span>{text}</span>
              {i === 2 && <strong>{story.result}</strong>}
            </div>
          ))}
        </div>
        <Trace id={id} at={at} />
        {enabled && (
          <button
            title="Replay story"
            aria-label="Replay story"
            onClick={() => {
              select(0);
              hold(false);
            }}
          >
            <RotateCcw size={16} />
          </button>
        )}
      </div>
    </div>
  );
}

export function Counter({ value }: { value: string }) {
  const { ref, running } = useVisibleMotion(0.65);
  const done = useRef(false);
  const label = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = label.current;
    if (!running || done.current || !el) return;
    const [a, b] = value.split(" → ");
    const from = b ? parseInt(a.replace("~", "")) : 0;
    const to = parseInt((b || a).replace("~", ""));
    const start = performance.now();
    let frame = 0;
    let previous = "";
    // Keep the original easing without asking React to render every frame.
    const tick = (t: number) => {
      const f = Math.max(0, Math.min(1, (t - start) / 1450));
      const num = Math.round(from + (to - from) * (1 - (1 - f) ** 2));
      const next =
        f === 1
          ? value
          : (b ? a + " → " : "") + (b || a).replace(/\d+\+?/, String(num));
      if (next !== previous) el.textContent = next;
      previous = next;
      if (f < 1) frame = requestAnimationFrame(tick);
      else {
        done.current = true;
        ref.current?.classList.add("finished");
      }
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [running, value, ref]);
  return (
    <div ref={ref} className="counter">
      <span className="sr-only">{value}</span>
      <b ref={label} aria-hidden="true">
        {value}
      </b>
    </div>
  );
}
function Trace({ id, at }: { id: number; at: number }) {
  if (id === 4)
    return (
      <div className="trace features" aria-hidden="true">
        {["Age", "Class", "Fare"].map((t, i) => (
          <span
            key={t}
            style={{
              transform:
                "translateX(" + (at === 1 ? [104, 104, -208][i] : 0) + "%)",
            }}
          >
            {t}
          </span>
        ))}
      </div>
    );
  const lines = [
    [
      ["Gemini", "JSON", "Values"],
      ["Gemini", "Invalid", "Blocked"],
      ["Repair", "Validate", "Result"],
    ],
    [
      ["Sensor", "MQTT", "Display"],
      ["Sensor", "Gap", "Alert"],
      ["Manual", "Entry", "Display"],
    ],
    [
      ["NIST", "Page 8", "Answer"],
      ["Cites", "Page 99", "Missing"],
      ["Verify", "Flag", "Review"],
    ],
    [
      ["Receipt", "Read", "Check"],
      ["Promo", "Discount", "Mismatch"],
      ["Labels", "Compare", "Model"],
    ],
    [],
    [
      ["SGD", "EMA", "Adam?"],
      ["Train", "Score", "FID ↓"],
      ["Adam", "FID", "9.056"],
    ],
  ];
  return (
    <div className="trace" aria-hidden="true" key={at}>
      {lines[id][at].map((t, i) => (
        <span key={i}>{t}</span>
      ))}
    </div>
  );
}
