import { EngineeringStory } from "../../edition";
import { notFound } from "next/navigation";
import { portfolio as p } from "@/content/portfolio";
import { Actions, Art, Copy, Out } from "../../parts";
import { Chart, Flow, Disclosure } from "../../interactive";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return p.projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const x = p.projects.find((x) => x.slug === slug);
  if (!x) return {};
  return { title: x.name + " · " + x.title, description: x.summary };
}
function Evidence() {
  return (
    <details>
      <summary>Inspect the evidence</summary>
      <p>Verifier test case · Only page 8 of nist_csf.pdf was retrieved.</p>
      <fieldset>
        <legend className="sr-only">Choose answer</legend>
        <label>
          <input type="radio" name="version" defaultChecked /> Original
        </label>
        <label>
          <input type="radio" name="version" /> Verified
        </label>
        <p>
          The Core is a taxonomy of outcomes <span>(nist_csf.pdf, p.99)</span>
          <span>[unverified — citation not in retrieved sources]</span>.
        </p>
      </fieldset>
      <p>
        The verifier removes the unmatched citation. Whether the passage
        supports the claim requires a separate check.
      </p>
      <Out href={p.projects[0].github + "/blob/main/tests/test_verifier.py"}>
        View verifier tests
      </Out>
    </details>
  );
}
export default async function Case({ params }: Props) {
  const { slug } = await params;
  const i = p.projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const x = p.projects[i],
    next = p.projects[i + 1],
    research = i === 3;
  const cuts = [
    0,
    ...(research
      ? ["=Reproducing", "=Random", "=What I learned"]
      : ["=01", ["=Evaluation", "=Single", "=Comparing"][i], "=What I’d"]
    ).map((prefix) => x.body.findIndex((l) => l.startsWith(prefix))),
    x.body.length,
  ];
  const labels = research
    ? ["Overview", "Approach", "Evaluation", "Takeaway"]
    : ["Overview", "Challenges", "Evaluation", "Next steps"];
  return (
    <div className={"wrap case " + slug}>
      <a className="phone all-projects" href="/#projects">
        ← All projects
      </a>
      <section className="row">
        <div>
          <small>
            {research ? "Research" : "Case study"}　 /　0{i + 1}
          </small>
          <h1>{x.name}</h1>
          <h2 className="subtitle">{x.title}</h2>
          <p>{x.summary}</p>
          <div className="date">{x.date}</div>
          <Actions i={i} />
        </div>
        <Art i={i} />
      </section>
      <EngineeringStory id={i + 2} />
      <section className="metrics">
        <div className="grid grid-cols-3 gap-3">
          {x.stats.map(([v, k]) => (
            <div key={k}>
              <b>{v}</b>
              {k}
            </div>
          ))}
        </div>
        <p>{x.context}</p>
      </section>
      <section className="architecture">
        <Disclosure
          title={
            research ? "Explore experimental setup" : "Explore architecture"
          }
          target="architecture-flow"
        />
        <small className="wide">
          {research ? "Experimental setup" : "System architecture"}
        </small>
        <div id="architecture-flow">
          <Flow steps={x.steps} explain={x.explain} />
        </div>
      </section>
      <div className="phone jumps">
        {labels.map((l, k) => (
          <a key={l} href={"#part" + k}>
            {l}
          </a>
        ))}
      </div>
      <div className="reader">
        <aside>
          {labels.map((l, k) => (
            <a href={"#part" + k} key={l}>
              0{k + 1}　{l}
            </a>
          ))}
        </aside>
        <article>
          {labels.map((l, k) => (
            <div key={l} id={"part" + k}>
              <small>
                0{k + 1}　 /　{l}
              </small>
              {research && k === 2 && (
                <div className="art">
                  <Chart kind="seeds" />
                </div>
              )}
              <Copy lines={x.body.slice(cuts[k], cuts[k + 1])} />
              {i === 0 && k === 2 && <Evidence />}
            </div>
          ))}
        </article>
      </div>
      <section className="between">
        <a href="/#projects">← All projects</a>
        <a
          className="accent"
          href={next ? "/projects/" + next.slug : "/#research"}
        >
          {next ? next.name : "Research"} →
        </a>
      </section>
    </div>
  );
}
