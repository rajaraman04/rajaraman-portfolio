import { Scene } from "./motion";
import { Decision } from "./decisions";
import { ArrowUpRight } from "lucide-react";
import { portfolio as p } from "@/content/portfolio";
import { Chart } from "./interactive";
export function Title({ tag, title }: { tag: string; title: string }) {
  return (
    <>
      <div className="eyebrow">{tag}</div>
      <h2>{title}</h2>
    </>
  );
}
export function Out({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children} <ArrowUpRight />
    </a>
  ) : null;
}
export function Art({ i }: { i: number }) {
  return (
    <Scene i={i}>
      {i >= 2 ? (
        <Chart kind={i === 2 ? "models" : "optimizers"} />
      ) : (
        <Decision invoice={i === 1} />
      )}
    </Scene>
  );
}
export function Actions({ i, home = false }: { i: number; home?: boolean }) {
  const x = p.projects[i];
  return (
    <div className="actions flex flex-wrap gap-6">
      {home && (
        <a className="accent" href={"/projects/" + x.slug}>
          {i === 3 ? "Explore research" : "Explore case study"} <ArrowUpRight />
        </a>
      )}
      <Out href={x.github}>GitHub</Out>
      <Out href={p.demos[i]}>Live demo</Out>
      {i === 3 && (
        <>
          <Out href={p.report}>Research report</Out>
          {!home && <Out href={p.notebook}>Notebook</Out>}
        </>
      )}
    </div>
  );
}
export function Copy({ lines }: { lines: string[] }) {
  return (
    <div className="copy">
      {lines.map((s, i) => {
        if (s.startsWith("|")) {
          if (lines[i - 1]?.startsWith("|")) return null;
          let rows = [];
          for (let j = i; lines[j]?.startsWith("|"); j++)
            rows.push(lines[j].slice(1).split("|"));
          const wide = rows[0].length > 3;
          const features = rows[0][0] === "Illustrative position";
          return (
            <div key={i}>
              {wide && (
                <div className="phone comparisons">
                  {features
                    ? rows[0].slice(1).map((label, k) => (
                        <div key={label}>
                          <strong>{label}</strong>
                          <p>
                            {rows
                              .slice(1)
                              .map((r) => r[k + 1])
                              .join(" → ")}
                          </p>
                        </div>
                      ))
                    : rows.slice(1).map((row) => (
                        <div key={row[0]}>
                          <strong>{row[0]}</strong>
                          <dl>
                            {row.slice(1).map((value, k) => (
                              <div key={k}>
                                <dt>{rows[0][k + 1]}</dt>
                                <dd>{value}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      ))}
                </div>
              )}
              <div
                className={wide ? "tablebox wide" : "tablebox"}
                key={i}
                tabIndex={0}
                role="region"
                aria-label={rows[0][0]}
              >
                <table>
                  <thead>
                    <tr>
                      {rows[0].map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.slice(1).map((row, k) => (
                      <tr key={k}>
                        {row.map((cell, j) => (
                          <td key={j}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        }
        if (/^[=!]/.test(s)) {
          const match = s.match(/^=0(\d) +/);
          return (
            <h3 key={i} id={match ? "challenge-" + match[1] : undefined}>
              {match && <small>0{match[1]} /</small>}
              {s.slice(match?.[0].length || 1)}
            </h3>
          );
        }
        if (s.startsWith("-"))
          return (
            <p key={i} className="bullet">
              {s.slice(1)}
            </p>
          );
        return (
          <p key={i} className={s.includes(" → ") ? "pipeline" : ""}>
            {s}
          </p>
        );
      })}
    </div>
  );
}
