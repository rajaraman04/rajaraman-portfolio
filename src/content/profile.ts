export const profile = {
  name: "Rajaraman Rajagopalan",
  role: "Applied AI Engineer",
  portrait: "/portrait.png",
  aws: "/aws-logo.png",
  email: "rajaramansiva667@gmail.com",
  social: [
    "https://www.linkedin.com/in/rajaraman04/",
    "https://github.com/rajaraman04",
  ],
  availability: "Open to full-time roles and internships",
  intro:
    "I build AI applications and backend systems, investigate where they fail, and measure whether my fixes work.",
  location: "Open to remote, hybrid and on-site opportunities across the US.",
  contact: [
    "I’m open to full-time opportunities and internships in AI Engineering, Agentic AI, Machine Learning and Generative AI.",
    "If your team is shipping LLM-powered products where accuracy and trust are non-negotiable, let’s talk.",
    "Open to remote, hybrid and on-site opportunities across the US.",
  ],
  resume:
    "https://github.com/rajaraman04/rajaraman04/raw/main/Resume_Rajaraman_Rajagopalan.pdf",
  projects: [
    { slug: "policypilot", name: "PolicyPilot" },
    { slug: "agentic-vision", name: "Agentic Vision" },
    { slug: "automl", name: "AutoML" },
    { slug: "gn-biggan", name: "GN-BigGAN" },
  ],
  chart: [
    ["CatBoost", "0.973"],
    ["LightGBM", "0.964"],
    ["XGBoost", "0.963"],
  ],
  optimizers: [
    ["Adam", "9.056", "9.222"],
    ["SGD + EMA", "21.462", "7.637"],
    ["+ Dynamic LR", "24.836", "7.335"],
  ],
  seeds: [
    ["Seed 0", "9.110", "9.249"],
    ["Seed 1", "9.833", "8.979"],
    ["Seed 2", "8.382", "9.244"],
  ],
};

export function gmail(subject = "Opportunity — AI Engineering", body = "") {
  const query = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: profile.name + " <" + profile.email + ">",
    su: subject,
  });
  if (body) query.set("body", body);
  return "https://mail.google.com/mail/?" + query.toString();
}
