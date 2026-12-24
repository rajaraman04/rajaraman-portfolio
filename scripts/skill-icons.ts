// Run npx tsx scripts/skill-icons.ts after changing the skill icon set.
import { writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { RiOpenaiLine } from "react-icons/ri";
import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiLangchain,
  SiLanggraph,
  SiClaude,
  SiGooglegemini,
  SiPytorch,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiPytest,
  SiEslint,
  SiFastapi,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJson,
  SiMlflow,
  SiDocker,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiReact,
  SiStreamlit,
  SiVite,
  SiPydantic,
  SiOptuna,
  SiClaudecode,
} from "react-icons/si";

const icons = {
  RiOpenaiLine,
  SiClaude,
  SiClaudecode,
  SiCplusplus,
  SiDocker,
  SiEslint,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGooglegemini,
  SiJavascript,
  SiJson,
  SiLangchain,
  SiLanggraph,
  SiMlflow,
  SiMongodb,
  SiNodedotjs,
  SiNumpy,
  SiOptuna,
  SiPandas,
  SiPydantic,
  SiPytest,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiStreamlit,
  SiTypescript,
  SiVite,
};
const symbols = Object.entries(icons).map(([id, Icon]) => {
  const svg = renderToStaticMarkup(createElement(Icon));
  return svg
    .replace("<svg ", '<symbol id="' + id + '" ')
    .replace("</svg>", "</symbol>");
});
writeFileSync(
  "public/skill-icons.svg",
  '<svg xmlns="http://www.w3.org/2000/svg">' + symbols.join("\n") + "</svg>",
);
