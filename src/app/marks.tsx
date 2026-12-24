import Image from "next/image";
import { Database, ChartNoAxesCombined, Network, Logs } from "lucide-react";
import { brands } from "@/content/portfolio";
const marks: Partial<Record<string, [string, string]>> = {
  Python: ["SiPython", "#448ad0"],
  "Python / Primary": ["SiPython", "#448ad0"],
  "C++": ["SiCplusplus", "#488bd7"],
  JavaScript: ["SiJavascript", "#ebca24"],
  TypeScript: ["SiTypescript", "#488cec"],
  LangChain: ["SiLangchain", "#30a49c"],
  LangGraph: ["SiLanggraph", "#3db7a2"],
  "OpenAI API": ["RiOpenaiLine", "#19b68c"],
  "Claude Vision API": ["SiClaude", "#da7756"],
  "Google Gemini API": ["SiGooglegemini", "#568aff"],
  PyTorch: ["SiPytorch", "#ef522f"],
  "scikit-learn": ["SiScikitlearn", "#ed9935"],
  Pandas: ["SiPandas", "#a98bff"],
  NumPy: ["SiNumpy", "#4c9efd"],
  pytest: ["SiPytest", "#39b0d7"],
  ESLint: ["SiEslint", "#9175e5"],
  FastAPI: ["SiFastapi", "#00b295"],
  "Node.js": ["SiNodedotjs", "#74b655"],
  "Express.js": ["SiExpress", "currentColor"],
  MongoDB: ["SiMongodb", "#39b764"],
  "MongoDB Atlas": ["SiMongodb", "#39b764"],
  JSON: ["SiJson", "currentColor"],
  MLflow: ["SiMlflow", "#3f99f5"],
  Docker: ["SiDocker", "#2496ed"],
  Git: ["SiGit", "#ee583a"],
  GitHub: ["SiGithub", "currentColor"],
  "GitHub Actions": ["SiGithubactions", "#4599f2"],
  React: ["SiReact", "#33c7ec"],
  Streamlit: ["SiStreamlit", "#f45150"],
  Vite: ["SiVite", "#a77aea"],
  Pydantic: ["SiPydantic", "#e6579b"],
  Optuna: ["SiOptuna", "#719fed"],
  "Claude Code": ["SiClaudecode", "#da7756"],
  Codex: ["RiOpenaiLine", "currentColor"],
};
export function SkillMark({ name }: { name: string }) {
  const [Icon, color] = marks[name] || [
    name === "ChromaDB"
      ? Database
      : name === "structured logging"
        ? Logs
        : name === "Sentence Transformers"
          ? Network
          : ChartNoAxesCombined,
    "var(--blue)",
  ];
  return (
    <span style={{ "--brand": color } as React.CSSProperties}>
      {typeof Icon === "string" ? (
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24">
          <use href={"/skill-icons.svg#" + Icon} width="24" height="24" />
        </svg>
      ) : (
        <Icon aria-hidden size={17} />
      )}
      {name}
    </span>
  );
}
export function Brand({ id, name }: { id: number; name: string }) {
  return (
    <h3 className="brand-name">
      <span className={"brandmark mark" + id}>
        <Image
          src={brands[id]}
          alt=""
          width={148}
          height={58}
          sizes={
            id === 0
              ? "57px"
              : id === 1
                ? "(max-width:760px) 86px, 124px"
                : id === 3
                  ? "148px"
                  : "124px"
          }
        />
      </span>
      {name}
    </h3>
  );
}
export function Trail() {
  return (
    <svg className="trail" viewBox="0 0 640 118" fill="none" aria-hidden="true">
      {Array.from({ length: 7 }, (_, i) => (
        <path
          key={i}
          stroke="currentColor"
          opacity={0.68 - 0.08 * i}
          transform={"translate(0 " + i * 5 + ")"}
          d="M0 83L52 67L80 73L172 25L232 64L263 50L337 88L398 42L430 50L495 9L567 65L589 51L640 77"
        />
      ))}
      <path
        className="route"
        stroke="var(--mint)"
        strokeDasharray="3 5"
        d="M20 91Q72 105 142 57T251 74T393 68T495 9"
      />
      <circle cx="495" cy="9" r="4" fill="var(--mint)" />
      <circle className="hiker" r="4" fill="var(--ink)" />
    </svg>
  );
}
