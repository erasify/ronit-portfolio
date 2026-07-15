# Ronit Rai — Portfolio

A multi-phase build. Each phase ships on its own, gets its own notes here, then we move to the next.

## Stack

- **React 18 + Vite** — component structure, fast dev server
- **Tailwind CSS** — utility-first styling, custom design tokens (see below)
- **React Router** (installed now, wired up in Phase 2 once there's more than one route)
- Plain SVG + CSS for the hero animation — no animation library needed for this

## Design system

The whole site is built around one idea: Ronit's actual work is a pipeline —
raw data in, a shipped product out. The design leans into that literally
instead of using a generic hero-with-gradient template.

| Token | Value | Use |
|---|---|---|
| `paper` | `#EEF1F6` | page background (graph-paper blue-grey, not the default cream) |
| `paper-line` | `#D7DEE9` | grid lines, borders |
| `ink` | `#1B2430` | primary text, dark surfaces |
| `ink-soft` | `#4A5468` | secondary text |
| `signal` | `#E8963C` | amber accent — CTAs, hover states |
| `data` | `#2F9E96` | teal accent — represents "data/pipeline" moments |

**Type:** `Space Grotesk` (display headlines), `IBM Plex Sans` (body),
`IBM Plex Mono` (data labels, nav, stats) — a technical pairing that matches
someone who works in notebooks and terminals daily.

**Signature element:** the animated pipeline diagram in the hero
(`ingest → transform → train → ship`), built as hand-coded SVG with a
flowing dashed line and pulsing nodes. It's not decoration — it's literally
what Ronit's ETL/ML work looks like, so it doubles as a one-glance summary
of his skill set.

## Phase 1 — Landing page ✅

**What's built:**
- Sticky nav with anchor links (About / Projects / Experience / Contact)
- Hero section with real profile content pulled from the resume: headline,
  positioning statement, quantified proof points (3 shipped products, ~30%
  reduction in manual reporting time, 2027 graduation), and the pipeline
  diagram signature element
- Skills strip along the bottom of the hero (Python, SQL, ML, Computer
  Vision, React/Node, Flask, REST APIs, MySQL/MongoDB)
- Fully responsive (mobile nav collapses, hero stacks to one column)
- Keyboard focus states, `prefers-reduced-motion` respected on all animation

## Phase 2 — About section ✅ (this phase)

**What's built:**
- Two-column About section directly under the hero
- Left: bio styled as a code comment block (`/** ... */`), pulled verbatim
  in meaning from the resume profile, plus a status line ("based in
  Karachi, Pakistan — open to remote & on-site roles")
- Right: the full technical skill set, styled as a terminal dependency
  manifest (`$ cat skills.manifest`) grouped into the same categories as
  the resume — `languages`, `ml_and_data`, `web_and_apis`, `databases`,
  `tools` — ending with a `✓ resolved N skills` line
- Kept the mono/terminal visual language from the hero's pipeline diagram
  so the two sections read as one system, not two different templates
- Responsive: stacks to one column on mobile, manifest block scrolls
  horizontally if needed instead of breaking layout

**Not in this phase (coming later):** Experience/Education timeline,
Contact page, WhatsApp click-to-chat + chatbot. Placeholder `<section>`
anchors still exist for those so navigation keeps working.

## Phase 3 — Projects ✅ (this phase)

**What's built:**
- Projects grid below About, three repo-style cards: ASL Recognition
  Model, House Price Prediction Web App, Space Shooting Game — each with
  description, tech tags, and a "view on GitHub ↗" link
- Cards styled like little terminal/editor windows (dot header, filename
  in kebab-case) to keep the same visual system as the hero and About
  section

### ⚠️ Action needed: update your GitHub link

You said to point all three project cards at your GitHub profile homepage
for now. I don't have your actual GitHub username, so it's set to a
placeholder. **To fix it:**

Open `src/components/Projects.jsx` and edit **line 2**:

```js
// TODO: replace with your real GitHub profile URL once you share it.
const GITHUB_PROFILE_URL = "https://github.com/your-username";
```

Replace `"https://github.com/your-username"` with your real profile URL
(e.g. `"https://github.com/ronitrai"`). That one line controls all three
project card links — no other files need to change. If you'd rather each
project link to its own individual repo instead of your profile, tell me
the three repo URLs and I'll wire those in per-card instead.

## Phase 5 — Contact + WhatsApp ✅ (this phase)

**What's built:**
- **Contact section** — dark closing section with a "Chat on WhatsApp"
  button (opens `wa.me` with a pre-filled greeting, no backend required)
  plus an email `mailto:` link and quick contact details
- **WhatsApp FAQ bot** — floating chat widget (bottom-right, visible on
  every section) that answers common recruiter questions locally using a
  small rule-based decision tree defined in `SCRIPT` at the top of
  `WhatsAppBot.jsx`: roles Ronit's looking for, tech stack, freelance
  availability, resume. Every path ends in either "talk to Ronit
  directly" (opens WhatsApp with a message pre-filled for that topic) or
  loops back to the main menu
- No AI/API calls involved — entirely rule-based and instant, so there's
  no hosting cost or API key to manage

### ⚠️ Action needed

1. **WhatsApp number** — set to `+92 336 132 1033` from the resume
   (formatted as `923361321033` in `Contact.jsx` line 2 and
   `WhatsAppBot.jsx` line 3). Update both if this isn't the right number.
2. **Resume link** — `WhatsAppBot.jsx` line 4 has
   `const RESUME_URL = "#"` as a placeholder. Point it at a hosted PDF
   once you have one (not yet wired into a download button — flag if you
   want that added).

## Phase 6 — Theme toggle, socials, logo, animation ✅ (this phase)

**What's built:**
- **Light/dark mode toggle** — sun/moon icon button in the nav
  (`ThemeToggle.jsx`). Uses Tailwind's `class` dark mode strategy, saves
  the choice to `localStorage`, and respects system preference on first
  visit. A tiny inline script in `index.html` sets the class before React
  mounts so there's no flash of the wrong theme. Dark variants were added
  across every section (`Nav`, `Hero`, `About`, `Projects`, `Experience`,
  `Contact`, `WhatsAppBot`, `PipelineDiagram`) so the whole site — including
  the hand-coded SVG pipeline diagram — switches cleanly.
- **Centralized contact/social config** — new `src/siteConfig.js` holds
  `GITHUB_URL`, `LINKEDIN_URL`, `REDDIT_URL`, `EMAIL`, `WHATSAPP_NUMBER`,
  and `RESUME_URL` in one place. `Nav`, `Projects`, `Contact`, and
  `WhatsAppBot` all import from here now instead of hardcoding values —
  update a link once, it updates everywhere.
- **Social links** — LinkedIn and Reddit are wired up in the Contact
  section (icon buttons, open in a new tab). GitHub is wired the same way
  but still points at the placeholder from Phase 3 — see action item below.
- **"Get in touch" CTA** — already existed in the Hero and Nav ("Let's
  talk" / "Get in touch" both scroll to `#contact`); left as-is since it
  was already covered.
- **Logo** — your uploaded "R" mark was background-removed and added to
  `src/assets/logo.png`, placed in the nav next to the wordmark (in a
  small white chip so it stays visible in dark mode), and used as the
  site favicon (`public/favicon-512.png` / `-192.png` / `-32.png`).
- **About-section photo animation** — a slow-rotating dashed gradient
  ring (teal → amber, matching the pipeline diagram's accent colors) plus
  a soft pulsing glow behind the profile photo. Wrapped in `motion-safe:`
  so it's automatically disabled under `prefers-reduced-motion`.

### ⚠️ Action needed

1. **GitHub URL** — `src/siteConfig.js` still has the Phase 3 placeholder
   (`github.com/your-username`). Update `GITHUB_URL` there once you share
   your real profile (or per-repo URLs) — it now controls the Contact
   section's GitHub icon *and* all three project cards from one spot.
2. **Logo source** — the mark you uploaded is a stock/template graphic
   (filename indicates a premium vector template), not a custom logo made
   for you. Worth confirming you have a license for commercial use before
   this goes live, or swapping in a custom mark later.
3. **Resume link** — still `RESUME_URL = "#"` in `src/siteConfig.js`,
   unchanged from Phase 5.

## Roadmap

| Phase | Scope |
|---|---|
| **1 — Landing page** | ✅ Done — hero, nav, skills strip |
| **2 — About section** | ✅ Done — profile + skills manifest |
| **3 — Projects** | ✅ Done — 3 project cards (GitHub link needs your input — see above) |
| **4 — Experience & Education** | ✅ Done — N2Five timeline + Sukkur IBA education entry |
| **5 — Contact + WhatsApp** | ✅ Done — WhatsApp CTA + rule-based FAQ bot |
| **6 — Theme toggle, socials, logo, animation** | ✅ Done — dark mode, LinkedIn/GitHub/Reddit links, logo, animated photo ring (GitHub URL still needs your input — see above) |
| **7 — Polish & deploy** | SEO meta tags, Open Graph image, Lighthouse pass, deployment (Vercel/Netlify) |

## Running it locally

```bash
npm install
npm run dev       # dev server, usually http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build
```

## Notes for next phase

- GitHub/LinkedIn URLs in the resume are placeholders (`GitHub ↗`, `LinkedIn`)
  with no actual links given — need the real URLs before Phase 3 (project
  cards link out to GitHub) and before finalizing nav/footer social links.
- Confirm the WhatsApp number to use for the `wa.me` link in Phase 5 (resume
  lists `+92 336 132 1033` — will use this unless told otherwise).
