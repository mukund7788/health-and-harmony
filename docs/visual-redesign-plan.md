# Health & Harmony + Progno — Industry Benchmark & Visual Redesign Plan

> **Purpose:** Research report comparing 20 leading wellness, clinical longevity, telehealth, and meal-delivery websites, paired with a concrete plan to reduce text density and introduce motion, imagery, and interactive UX on `health-and-harmony-beta.vercel.app`.

---

## 1. Industry Benchmark (20 Websites Analyzed)

### A. Clinical Longevity & Biomarker Platforms
1. **Function Health (`functionhealth.com`)** — Minimal copy; animated biomarker cards that slide and populate on scroll; warm editorial authority.
2. **Superpower (`superpower.com`)** — Next.js/Webflow scroll choreography, 3D visual accents, 100+ lab test catalog turned into scannable visual tiles, interactive onboarding quiz.
3. **InsideTracker (`insidetracker.com`)** — Floating UI cards showing color-coded biomarker zones (*Optimal / Needs Attention*) paired with food-as-medicine visuals.
4. **Levels (`levels.com`)** — Interactive live graph simulation on the landing page where visitors toggle meals to see glucose curves before signing up.

### B. Personalized Nutrition & Microbiome Science
5. **Seed (`seed.com`)** — Radical minimalism; macro 3D & microscopic looping video showing capsule delivery instead of long scientific paragraphs.
6. **ZOE (`zoe.com`)** — Interactive sliders for gut/metabolic response + documentary-style human video stories.
7. **Ritual (`ritual.com`)** — Transparent layering animations showing ingredients and capsule mechanics; ultra-clean minimalist grids.
8. **Thorne (`thorne.com`)** — Goal-based filtering, clean supplement fact drawers, and an interactive advisor flow.
9. **Viome (`viome.com`)** — Progressive disclosure assessment quiz that previews a sample personalized plan before checkout.
10. **AG1 (`drinkag1.com`)** — Cinematic morning-ritual hero video loop + interactive "What's Inside" ingredient breakdown on hover/click.

### C. Integrative Telehealth & Specialist Care
11. **Parsley Health (`parsleyhealth.com`)** — Warm practitioner and patient photography; symptom-based navigation ("Find your care plan") instead of text walls.
12. **Nourish (`usenourish.com`)** — Friendly dietitian portraits, crisp vector micro-animations, and frictionless eligibility checks.
13. **Midi Health (`midihealth.com`)** — Empathetic human portraiture, calm UI transitions, and direct specialist-booking CTAs.
14. **Oura (`ouraring.com`)** & **15. Whoop (`whoop.com`)** — Distill complex metrics into a single daily readiness/recovery visual score and correlative timeline.

### D. Custom Meal Delivery & Functional Rituals
16. **Sakara (`sakara.com`)** — Moody, editorial food photography and slow-panning hero video loops; minimal serif headlines.
17. **Thistle (`thistle.co`)** — Bright, appetite-inducing meal photography, animated meal-box reveals, and instant availability checks.
18. **Daily Harvest (`daily-harvest.com`)** — Visual box-building grid with hover micro-animations and bold food imagery.
19. **Moon Juice (`moonjuice.com`)** — Categorizes by desired state (*Calm, Power*) with sensory photography and subtle hover motion.
20. **Kettle & Fire (`kettleandfire.com`)** — Scannable iconography and clean accordions that hide dense nutrition details until tapped.

---

## 2. Gap Analysis: Current HnH + Progno Site vs. Industry Leaders

| Area | Current State | Gap to Close |
|---|---|---|
| **Text Density** | Long multi-line paragraphs on Home, Program cards, and Workspace section | Cut visible copy by ~50%; move detailed inclusions into expandable drawers/modals or tabs |
| **Imagery & Video** | Zero photography or ambient video; text-only cards | Add ambient looping hero video/motion + curated clinical, botanical, and plated-meal photography |
| **Motion & Scroll** | Static sections (only tab clicks animate state) | Add `framer-motion` scroll choreography, smooth card transitions, and interactive micro-feedback |
| **Interactive Discovery** | Visitors must read all 7 programs to pick one | Add a **2-Tap Program & Meal Matcher** ("What is your primary goal?") that recommends the exact HnH program + Progno pairing |
| **Visual Proof** | Text list of Google Sheets/Chat/Meet/Drive | Replace with an **interactive visual mockup** of the Daily Audit & Growth Dashboard |

---

## 3. Visual Redesign Plan (Low-Text, High-Visual, Interactive)

### 3.1 Hero: Ambient Video + Minimalist Copy
- **Visual:** Full-bleed or split **ambient looping video** (slow-motion botanical/culinary wellness ritual, muted auto-play with `prefers-reduced-motion` fallback) paired with a crisp frosted-glass **Live Daily Rhythm** widget.
- **Copy:** Short 6–8 word headline + 1-sentence subtitle + 1 primary CTA (`Find your program`) and 1 secondary CTA (`WhatsApp`).

### 3.2 Interactive "Find Your Path" Matcher (Inspired by Superpower / Parsley / ZOE)
- A compact, interactive 2-step selector right on the Home page:
  1. **Pick your focus:** *90-Day Reset*, *Quick Clarity*, *Sports Performance*, *Specific Condition*, *Post-Partum Recovery*, *Second Opinion*, or *7-Day Detox*.
  2. **Instant Visual Recommendation:** Animates in the matching HnH program + whether Progno meals & doorstep labs are included, with a 1-click WhatsApp CTA.

### 3.3 Visual Progno Kitchen Showcase (Inspired by Sakara / Thistle / Daily Harvest)
- Replace text blocks with a **visual meal-card carousel/grid** featuring plated-meal photography, macro-sync badges, and a 3-icon benefit strip (*Zero Grocery Waste · Mess-Free Kitchen · On-Time Delivery*).

### 3.4 Compact Program & Product Cards (Inspired by Kettle & Fire / Function Health)
- Keep cards ultra-scannable: **Title, Duration badge, 1-line summary, 3 visual chips, CTA**.
- Full inclusion lists live inside a smooth **"View clinical inclusions" drawer/accordion** so pages breathe with generous whitespace.

### 3.5 Interactive Daily Audit Visual Preview (Inspired by InsideTracker / Levels)
- Replace the 4-row Google Workspace text list with an **animated mini-dashboard preview** showing:
  - *Evening Meal Clearance (Approved by Doctor)*
  - *Biomarker Trend (Optimal Zone)*
  - *Google Sheets + Chat + Meet* status pills.

---

## 4. Technical Execution Plan (Once Approved)
1. **Install `framer-motion`** for smooth, accessible scroll reveals, layout transitions (`layoutId`), and drawer animations (respecting `prefers-reduced-motion`).
2. **Add Visual Assets (`public/media/`):** Curated, optimized wellness/clinical/culinary photography and a lightweight compressed ambient hero video loop (WebM/MP4) with poster image fallback.
3. **Refactor Components for Minimal Text & Motion:** Update `Home`, `Programs`, `Products`, and `Progno` with the new visual components while preserving all existing routes, contact info, and passing tests.
4. **Verify:** Run `npm test`, `npm run lint`, `npm run build`, capture desktop & mobile headless Chrome screenshots, and re-deploy to Vercel.
