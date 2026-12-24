import { portfolio } from "@/content/portfolio";
export default function sitemap() {
  const root = process.env.SITE_URL || "http://localhost:3000";
  return ["", ...portfolio.projects.map((x) => "/projects/" + x.slug)].map(
    (path) => ({ url: root + path }),
  );
}
