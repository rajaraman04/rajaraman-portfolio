# Rajaraman Rajagopalan · Applied AI Engineer

Independent Next.js App Router portfolio with TypeScript, Tailwind CSS, CSS motion, Canvas and local Geist fonts. The project runs independently of the previous website.

## Local review

Use Node.js 22.16 or newer in the Node 22 line. Run `npm ci` on a fresh checkout, then `npm run dev`. Open http://localhost:3000. Press Ctrl or Cmd + K to search pages. The sun and moon switch themes. The footer and search palette contain the persistent motion control.

## Content

Edit [src/content/portfolio.ts](src/content/portfolio.ts). Use project slugs consistently across links and styles. Keep project order aligned with the four technical illustrations, metrics, and case study chapter boundaries. In article copy, a leading equals sign or exclamation mark identifies a heading, a hyphen marks a list item, and adjacent pipe-delimited lines form a table. The first line supplies its column headers.

- The header, mobile menu, hero and contact section share the résumé URL in `src/content/profile.ts`. Replace `Resume_Rajaraman_Rajagopalan.pdf` on the main branch of `rajaraman04/rajaraman04` to update the download. Keep that repository public. An empty `resume` hides the links.
- Set each certificate’s `pdf` after approving its public copy. Set `report` for the reviewed research report. Never copy unreviewed documents or private data into the public folder.
- Set the two `demos` entries to the deployed PolicyPilot and Agentic Vision URLs in that order.
- Both themes use the same natural-color portrait. Replace `public/portrait.png` with a transparent square crop to change it.
- The PolicyPilot example is based on the public verifier test. The interactive diagrams illustrate recorded results and do not call model APIs.

## Email

The default form opens a draft in Gmail. The visitor reviews and sends the draft there. Google sign-in may be required. Direct email and social links are always available.

For server delivery, copy `.env.example` to `.env.local`. Configure a Resend API key in `RESEND_API_KEY` and a verified sender address in `CONTACT_FROM`. Keep both private. Rebuild with the values available during build and runtime. The form then submits to `/api/contact`. Replies go to the submitted address. Success means Resend accepted the request. Test actual inbox receipt separately before launch.

The route checks field values, a honeypot and a per-process limit of three submissions per minute. Use a trusted proxy that overwrites X-Real-IP and enforce a shared edge rate limit for multi-instance hosting. Without a trusted IP header, visitors share one local bucket.

## Verification

Run `npm run check` and `npm test` for type checks and mocked delivery tests. No external email is sent by the tests.

For browser checks, run `npx playwright install chromium --only-shell`, `npm run build` and `npm run start -- --port 3217`. In a second terminal run `npm run review`. Set `TEST_URL` to override the base URL. Checks cover the home page, four project routes, theme persistence, search, disclosures, diagrams, invalid form input, unknown routes, responsive overflow and automated axe scans.

## Deployment

Use a Node-capable Next.js host. Set `SITE_URL` to the final HTTPS origin without a trailing slash before building. This drives metadata, structured data, robots and sitemap URLs. Configure the email variables as described above. Use `npm ci`, `npm run build` and `npm start`. Check public links, small-screen navigation, keyboard behavior, inbox delivery and both themes on the final host. Hosting and publication are separate steps.

## Motion Edition

The engineering narrative, official artwork paths and typed phrases are in src/content/portfolio.ts. The stage buttons stop autoplay for reading and the replay icon restarts the sequence. The chart values reflect recorded results. Diagram traces are illustrative.

Official organization assets were sourced from [NutriScan by Nuv Ahuja](https://getnutriscan.com/favicon.png), [Universal Instruments](https://www.uic.com/wp-content/uploads/2022/08/UIC_logo_w_tag_400px.png), [Binghamton University](https://www.binghamton.edu/communications-and-marketing/img/logos/BU-logo.png) and [SASTRA](https://sastra.edu/templates/santosh/images/sastratransp.png). All marks belong to their respective owners. Skill chips use React Icons with generic category icons where needed.

For extra browser tests run node tests/motion.mjs and node tests/edition.mjs with the same test server. The latter intercepts the draft window and sends no email.

## Mobile layouts

Phones use the compact copy in src/content/portfolio.ts. The menu opens a touch drawer, and search is available on demand. The desktop keyboard shortcut still opens search directly. Responsive typography, tables and disclosures are in src/app/mobile.css. Run node tests/mobile.mjs against the running production build to check eight viewport sizes.

The bundled Geist variable files in src/app/fonts are Latin subsets of the installed Geist fonts with punctuation, math symbols and arrows. The OFL license is included there. Regenerate the subsets for additional writing systems.
