import { MotionButton, MotionProvider } from "./motion";
import "./globals.css";
import "./motion.css";
import "./edition.css";
import "./mobile.css";
import localFont from "next/font/local";
const GeistSans = localFont({
  src: "./fonts/Geist-Latin.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
});
const GeistMono = localFont({
  src: "./fonts/GeistMono-Latin.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
  preload: false,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "Consolas", "monospace"],
});
import { portfolio as p } from "@/content/portfolio";
import { Header, Social } from "./interactive";
import { ArrowUp } from "lucide-react";
export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: { default: p.name + " | " + p.role, template: "%s | " + p.name },
  description: p.intro,
  twitter: { card: "summary_large_image" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={GeistSans.variable + " " + GeistMono.variable}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              `(() => {
                const settings = document.documentElement.dataset;
                let paused = false;
                try {
                  if (localStorage.theme === 'light') settings.theme = 'light';
                  paused = localStorage.motion === 'paused';
                } catch {}
                settings.motion = paused || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'on';
              })()`,
          }}
        />
      </head>
      <body id="top">
        <a href="#main" className="skip">
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <footer className="wrap flex flex-wrap justify-between items-center gap-5">
            <a href="/#top" className="phone footerLogo" aria-label="RR. Home">
              RR<span>.</span>
            </a>
            <span className="phone">{p.name}</span>
            <span className="copyright">
              © {new Date().getFullYear()} {p.name}
            </span>
            <Social />
            <MotionButton />
            <a href="#top">
              Back to top <ArrowUp />
            </a>
          </footer>
        </MotionProvider>
      </body>
    </html>
  );
}
