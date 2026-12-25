import { EngineeringStory, Counter } from "./edition";
import { Brand, SkillMark, Trail } from "./marks";
import { TypeLine, StackRibbon } from "./motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { compact, portfolio as p } from "@/content/portfolio";
import { Actions, Art, Copy, Title, Out } from "./parts";
import { Social, Contact, Disclosure, ResumeLink } from "./interactive";

function ToolList({ tools }: { tools: string }) {
  return (
    <>
      <div className="tools wide">{tools.replaceAll(", ", "  /  ")}</div>
      <div className="phone mini-tools">
        {tools.split(", ").map((tool) => (
          <span key={tool}>{tool}</span>
        ))}
      </div>
    </>
  );
}
function ProjectRow({ i }: { i: number }) {
  const x = p.projects[i];
  return (
    <div className="projectBlock">
      <article className={"row " + x.slug}>
        <Art i={i} />
        <div>
          <small>
            {i === 3
              ? "Binghamton University  /  2025"
              : "Case study  /  0" + (i + 1)}
          </small>
          <h3 className={i === 3 ? "wide" : undefined}>
            {i === 3 ? x.title : x.name}
          </h3>
          {i === 3 && (
            <>
              <h3 className="phone">{x.name}</h3>
              <strong className="phone">{x.title}</strong>
            </>
          )}
          {i !== 3 && <strong>{x.title}</strong>}
          <p className="wide">{x.summary}</p>
          <p className="phone">{compact.summaries[i]}</p>
          <div className="phone finding">{compact.findings[i]}</div>
          {i !== 3 && (
            <div className="result wide">
              {x.stats[0].join("  ·  ")} <span>/</span>{" "}
              {x.stats[1].join("  ·  ")}
            </div>
          )}
          <ToolList tools={x.tools} />
          <Actions i={i} home />
        </div>
      </article>
      <EngineeringStory id={i + 2} />
    </div>
  );
}

export default function Home() {
  return (
    <div className="wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: p.name,
            jobTitle: p.role,
            sameAs: p.social.slice(0, 2),
            url: process.env.SITE_URL,
          }),
        }}
      />
      <section className="hero">
        <div>
          <div className="available">{p.availability}</div>
          <h1 aria-label={p.name}>
            {(p.name + ".").split("").map((letter, i) =>
              letter === " " ? (
                <br key={i} />
              ) : (
                <span
                  key={i}
                  aria-hidden="true"
                  style={{ animationDelay: i * 34 + "ms" }}
                >
                  {letter}
                </span>
              ),
            )}
          </h1>
          <div className="role">{p.role}</div>
          <TypeLine />
          <p>{p.intro}</p>
          <a className="current" href="#nutriscan">
            {p.jobs[0].role} at NutriScan
          </a>
          <div className="hero-links">
            <div className="cta">
              <a className="primary" href="#projects">
                Explore My Work <ArrowUpRight />
              </a>
              <ResumeLink compact />
            </div>
            <Social />
          </div>
          <div className="location">{p.location}</div>
        </div>
        <div className="portrait">
          <svg viewBox="0 0 500 450" aria-hidden="true">
            <path
              d="M15 285a235 235 0 0 1 470 0M9 285h12m-6 -6v12M479 285h12m-6 -6v12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
          <Image
            src={p.portrait}
            alt={p.name}
            width={501}
            height={501}

            loading="eager"
            fetchPriority="high"
            sizes="(max-width:760px) 194px, (max-width:1200px) 41vw, 501px"
          />
        </div>
      </section>
      <section className="highlights" aria-label="Engineering Highlights">
        <h2>Engineering Highlights</h2>
        {p.highlights.map((x, i) => (
          <a key={x.value} href={x.href}>
            <Counter value={x.value} />
            <strong>
              <span className="wide">{x.label}</span>
              <span className="phone">{compact.labels[i]}</span>{" "}
              <ArrowUpRight />
            </strong>
            <p className="wide">{x.detail}</p>
            <p className="phone">{compact.evidence[i]}</p>
          </a>
        ))}
      </section>
      <StackRibbon />
      <section id="experience">
        <Title tag="Industry work" title="Professional Experience" />
        {p.jobs.map((j, i) => (
          <article
            className="job"
            id={i ? "universal" : "nutriscan"}
            key={j.name}
          >
            <div className="date">{j.date}</div>
            <div>
              <div className="between">
                <Brand name={j.name} id={i} />
                <span className="wide">{j.place}</span>
              </div>
              <strong className="accent">{j.role}</strong>
              <span className="phone job-place">{j.place}</span>
              <p className="phone job-intro">{compact.jobs[i]}</p>
              <div className="wide">
                <Copy lines={j.summary} />
              </div>
              <EngineeringStory id={i} />
              <ToolList tools={j.tools} />
              <details className="phone">
                <summary>Responsibilities</summary>
                <Copy lines={j.summary} />
              </details>
              <details>
                <summary>Engineering challenge</summary>
                <Copy lines={j.challenge} />
              </details>
              {j.extra.length > 0 && (
                <details>
                  <summary>Additional contributions</summary>
                  <Copy lines={j.extra} />
                </details>
              )}
            </div>
          </article>
        ))}
      </section>
      <section id="projects">
        <Title tag="Applied AI & machine learning" title="Projects" />
        {p.projects.slice(0, 3).map((x, i) => (
          <ProjectRow key={x.slug} i={i} />
        ))}
      </section>
      <section id="research" className="gn-biggan">
        <Title tag="Master’s coursework" title="Research Project" />
        <ProjectRow i={3} />
      </section>
      <section id="skills">
        <Title tag="Skills in practice" title="Technical Capabilities" />
        {p.skills.map((s, i) => (
          <div className="skill" key={s.name}>
            <strong className={i ? "wide" : undefined}>{s.name}</strong>
            {i > 0 && (
              <Disclosure
                title={s.name}
                initial={i === 1}
                target={"skill-" + i}
              />
            )}
            <div id={"skill-" + i}>
              {s.description}
              <div className="chips">
                {s.tools.split(", ").map((t) => (
                  <SkillMark key={t} name={t} />
                ))}
              </div>
            </div>
            {i > 0 && (
              <a className="accent" href={s.href}>
                {s.proof} <ArrowUpRight />
              </a>
            )}
          </div>
        ))}
      </section>
      <section id="about">
        <Title tag="About me" title="The curiosity behind my work" />
        <div className="story">
          <blockquote>
            “How do we know when we can trust what an AI system produces?”
            <svg viewBox="0 0 350 160" aria-hidden="true">
              {Array.from({ length: 15 }, (_, i) => (
                <path
                  key={i}
                  transform={"translate(0 " + i * 5 + ")"}
                  d="M0 66 C120 143 210 -48 350 22"
                  fill="none"
                  stroke="currentColor"
                />
              ))}
            </svg>
          </blockquote>
          <div>
            <Copy lines={p.about} />
            <Trail />
          </div>
        </div>
      </section>
      <section id="education">
        <Title tag="Academic background" title="Education" />
        {p.education.map(([name, place, degree, gpa, date, other], i) => (
          <div key={name} className="school">
            <Brand name={name} id={i + 2} />
            <span>{place}</span>
            <strong>{degree}</strong>
            <small>GPA {gpa} / 4.00</small>
            <div>
              {i === 0 ? (
                <>
                  <span className="wide">{other}</span>
                  <details className="phone">
                    <summary>Relevant coursework</summary>
                    {other}
                  </details>
                </>
              ) : (
                other
              )}
              {name.startsWith("Binghamton") && (
                <a className="accent block" href="/projects/gn-biggan">
                  Graduate research <ArrowUpRight />
                </a>
              )}
            </div>
            <div className="date">{date}</div>
          </div>
        ))}
      </section>
      <section id="certifications">
        <Title tag="Credentials" title="Certifications" />
        <Image src={p.aws} alt="AWS" width={116} height={64} className="aws" />
        <div className="grid gap-5 md:grid-cols-2">
          {p.certificates.map((c) => (
            <article key={c.title}>
              <h3>{c.title}</h3>
              <p>Amazon Web Services</p>
              <small>{c.date}</small>
              <Out href={c.pdf}>View certificate</Out>
            </article>
          ))}
        </div>
      </section>
      <section id="notes">
        <Title tag="Three field notes" title="Engineering Notes" />
        {p.notes.map((n, i) => (
          <details
            id={"note-" + (i + 1)}
            key={n.title}
            className={p.projects[i].slug}
          >
            <summary>
              <span>
                <small>
                  0{i + 1}　 /　 {p.projects[i].name}
                </small>
                {n.title}
              </span>
            </summary>
            <Copy lines={n.lines} />
            <a className="accent" href={"/projects/" + p.projects[i].slug}>
              Read the case study <ArrowUpRight />
            </a>
          </details>
        ))}
      </section>
      <section id="contact">
        <Contact
          ready={!!(process.env.RESEND_API_KEY && process.env.CONTACT_FROM)}
        />
      </section>
    </div>
  );
}
