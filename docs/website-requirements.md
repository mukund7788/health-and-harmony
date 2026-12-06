# Health & Harmony (HnH) & Progno — Website Requirements & Implementation Plan (v1.0)

> **Document Purpose:** Refined Business Analyst (BA), Product Owner (PO), and Developer specification for the **Health & Harmony (HnH)** and **Progno** web application. All v1 open questions have been resolved so development can proceed immediately with zero blockers.

---

## 1. Product Owner (PO) Vision & Scope

### 1.1 Project Overview
- **Client / Owner:** Kunal Kohli
- **Parent Brand:** **Health & Harmony (HnH)** — *"Curating advanced clinical science and nutritional intelligence to elevate your everyday vitality."*
- **Child Brand:** **Progno** — Custom meal facility synced to doctor-prescribed health charts.
- **Primary Business Goal:** Convert visitors into qualified consultation and pre-order leads via **WhatsApp (`+91 81417 10180`)** and **Email (`Hnh.nutrition1@gmail.com`)**.
- **Target Hosting:** **Vercel** (Next.js App Router, static-first build).

### 1.2 Target Personas
1. **Busy Professionals:** Want structured daily nutrition, accountability, and zero meal-prep fatigue.
2. **Athletes & Active Individuals:** Seeking sports-specific conditioning, recovery, and physio/doctor alignment.
3. **Condition-Specific & Post-Partum Clients:** Need compassionate, doctor-led recovery and family-doctor coordination.
4. **Second-Opinion Seekers:** Want an integrated view across Allopathy, Ayurveda, Homeopathy, and Dental before major health decisions.

### 1.3 v1 Scope Boundaries
- **In Scope (v1):**
  - Marketing & informational site covering HnH, all 7 programs, placeholder nutrition products, Progno custom meals, Second Opinions, and Contact/Inquiry.
  - Pre-filled WhatsApp inquiry flows across all CTAs and the contact form.
  - Responsive mobile-first UI, SEO metadata, and medical disclaimer.
- **Out of Scope (v1 — Deferred to v2):**
  - Online payment gateway / e-commerce cart checkout.
  - Custom client portal login/dashboard (clients continue using HnH's existing Google Workspace audit ecosystem: Sheets, Chat, Meet, Drive, Gmail).
  - Backend database or CMS.

### 1.4 Resolved Product Decisions (Previously Open Questions)
1. **Nutrition Products (v1 Strategy):** Launch `/products` with 4 representative placeholder categories/items (*7-Day Detox Hamper*, *Herbal & Digestive Infusions*, *Daily Micronutrient Support*, *Active Recovery Blends*) marked **"Pre-order / Inquire via WhatsApp"**. Data lives in `src/data/products.ts` for instant 1-file replacement when Kunal provides final SKUs and prices.
2. **Brand Assets & Design System (v1 Lock):**
   - **Colors:** Deep Forest Green (`#1B4332` primary), Sage Green (`#52796F` secondary), Warm Cream (`#FAF8F5` page background), Soft Sand (`#F2EFE9` card surface), Warm Terracotta (`#C86D51` primary CTA accent), Deep Charcoal (`#1E2421` body text).
   - **Typography:** `Cormorant Garamond` or `Playfair Display` (headings, editorial wellness feel) + `Plus Jakarta Sans` (body/UI readability) via `next/font/google`.
   - **Logos:** Clean typographic SVG wordmarks for **HnH** and **Progno** until official brand files are supplied.
   - **Imagery:** Curated wellness/nutrition placeholder visuals or clean icon/illustration cards until custom photography is ready.
3. **Contact Form Handling:** Zero-backend **WhatsApp Deep-Link Builder** (`https://wa.me/918141710180?text=...`) that formats the user's name, selected service/program, and message into a ready-to-send WhatsApp message, paired with a secondary `mailto:Hnh.nutrition1@gmail.com` option. No API keys or email servers required for Vercel launch.
4. **Client Portal:** Excluded from v1. Replaced with a clear explanation of how existing clients use HnH's Google Workspace ecosystem, plus an FAQ item.

---

## 2. Business Analyst (BA) Functional Requirements

### 2.1 Brand & Company Hierarchy
- **HnH — Health & Harmony (Parent Company):**
  1. Wellness Services & Consulting
  2. Nutrition Products
  3. Second Opinions
- **Progno (Child Company):**
  1. Custom Meal Facility (paired with doctor-prescribed charts)

### 2.2 Core User Flows
1. **Program Discovery Flow:** Home -> *Healing Horizons* overview -> `/programs` -> Compare 7 programs -> Click `Inquire on WhatsApp` (pre-fills selected program name).
2. **Progno Meal Flow:** Home Progno Spotlight or Nav -> `/progno` -> Review hygiene, zero-waste, and timing benefits -> Click `Pair Meals with a Program` -> WhatsApp inquiry.
3. **Product Pre-order Flow:** Nav -> `/products` -> Filter by category -> Click `Pre-order via WhatsApp` (pre-fills product name).
4. **Second Opinion Flow:** Nav -> `/second-opinions` -> Review 4 medical systems -> Click `Book Second Opinion` -> WhatsApp inquiry.

### 2.3 Content & Copy Hygiene Rules
- Fix all source PDF typos on the website:
  - *"Vitalality Metrics & Diagnosis"* -> **Vitality Metrics & Diagnostics**
  - *"Second Opinios"* -> **Second Opinions**
  - *"Health and Hormony"* -> **Health & Harmony**
  - **7 Days Detox:** Replace the duplicated Second Opinions intro paragraph from the PDF with detox-specific copy (focused on metabolic reset, digestive rest, and the 7-day hamper).
- **Pricing Display:** Since brochure programs have custom/consultation-based pricing, display `"Consultation-based pricing · Inquire for details"` on program cards so users know what to expect.
- **Medical Disclaimer:** Include a concise footer notice stating that website content is informational and clinical programs require formal enlistment and doctor review.

---

## 3. Information Architecture & Page Specifications

### Global Elements
- **Header:** Sticky top bar with `Health & Harmony` wordmark, links (`Home`, `Programs`, `Products`, `Progno`, `Second Opinions`, `Contact`), and a `Book Consultation` CTA button. Mobile hamburger drawer on `< 768px`.
- **Footer:** Parent/child brand summary, quick links, contact details (`+91 81417 10180`, `Hnh.nutrition1@gmail.com`, `@hnh_wellness`), and medical disclaimer.

### Page 1: Home (`/`)
1. **Hero Section:** Headline, tagline, `Explore Programs` primary CTA, `Talk on WhatsApp` secondary CTA.
2. **Company Structure (4 Pillars):** Clear visual grouping of **HnH** (Wellness Services, Nutrition Products, Second Opinions) and **Progno** (Custom Meal Facility).
3. **Client Journey — *Healing Horizons* (6 Steps):**
   1. Enlistment (registration, consent, secure channels, payment, portal credentials)
   2. History Session (medical & lifestyle baseline)
   3. Vitality Metrics & Diagnostics (lab work & biomarker decoding)
   4. Specialist Roundtable (multidisciplinary doctor review)
   5. Metabolic Profiling & Nutritional Blueprint (macro/micro targets & custom diet chart)
   6. Delivery (final customized protocol & portion guidelines)
4. **Daily Audits & Google Workspace Ecosystem:** Explains end-of-day doctor reviews and how **Sheets** (audits, workout trackers, growth dashboard), **Chat**, **Meet**, **Drive**, and **Gmail** keep clients accountable, alongside tailored workout suggestions.
5. **Featured Programs Preview:** 3 highlighted programs + `View All 7 Programs` button.
6. **Progno Spotlight:** *"Because you can't control every variable in your schedule, we also control the kitchen."* + 3 benefit icons + link to `/progno`.
7. **FAQ Accordion:** Answers key questions (How daily audits work, doorstep sample collection availability, whether Progno requires a program, and consultation pricing).

### Page 2: Wellness Programs (`/programs`)
All 7 programs in uniform, scannable cards with duration, inclusions list, and pre-filled WhatsApp CTA:
1. **3 Month Foundation** (90 days)
2. **Single Sitting Insight** (One-time consultation)
3. **Active Sports Program** (Duration varies by focus)
4. **Specific Condition Programs** (Duration varies by focus)
5. **Post-Partum Rehab** (Duration varies by focus)
6. **Second Opinions** (Allopathy, Ayurveda, Homeopathy, Dental)
7. **7 Days Detox** (7 days — daily wellness coach, detox hamper, metabolic reset menu, digestive rest)

### Page 3: Nutrition Products (`/products`)
- Category filter pills (`All`, `Detox & Hampers`, `Infusions & Teas`, `Daily Support`) + responsive card grid.
- Placeholder SKUs ready to swap in `src/data/products.ts`.

### Page 4: Progno — Custom Meal Facility (`/progno`)
- Dedicated breakdown of: **Eliminating Daily Fatigue & Grocery Waste**, **Reclaiming a Mess-Free Kitchen**, **Precision Timing & Zero Skipped Meals**, **Clinical Customization**, and **Uncompromised Food Hygiene**.

### Page 5: Second Opinions (`/second-opinions`)
- Features the quote *"Many minds focused on one truth reveal what a single glance misses."*
- 4-column grid for **Allopathy**, **Ayurveda**, **Homeopathy**, and **Dental**, plus inclusions (history session, records review, doorstep samples, virtual doctor session, family doctor coordination).

### Page 6: Contact & Inquiry (`/contact`)
- Direct cards for Phone/WhatsApp (`+91 81417 10180`), Email (`Hnh.nutrition1@gmail.com`), and Instagram (`@hnh_wellness`).
- Interactive Inquiry Form (Name, Phone, Email, Interest dropdown, Message) that generates a pre-filled WhatsApp link on submit.

---

## 4. Developer Architecture & Technical Plan

### 4.1 Tech Stack
- **Framework:** Next.js (App Router) with TypeScript
- **Styling:** Tailwind CSS (CSS variables in `globals.css` for `#1B4332`, `#52796F`, `#FAF8F5`, `#F2EFE9`, `#C86D51`, `#1E2421`)
- **Icons:** `lucide-react`
- **Fonts:** `next/font/google` (`Playfair_Display` + `Plus_Jakarta_Sans`)

### 4.2 Planned Directory Structure
```text
src/
├── app/
│   ├── layout.tsx          # Global fonts, metadata, Navbar, Footer
│   ├── globals.css         # Tailwind + design system color tokens
│   ├── page.tsx            # Home (/)
│   ├── programs/page.tsx   # All 7 programs (/programs)
│   ├── products/page.tsx   # Nutrition products (/products)
│   ├── progno/page.tsx     # Progno custom meals (/progno)
│   ├── second-opinions/page.tsx
│   └── contact/page.tsx    # Contact & WhatsApp form (/contact)
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ProgramCard.tsx
│   ├── ProductCard.tsx
│   ├── JourneySteps.tsx
│   ├── FaqAccordion.tsx
│   └── WhatsAppButton.tsx
└── data/
    ├── contact.ts          # Phone, WhatsApp helper, email, social links
    ├── journey.ts          # 6-step Healing Horizons data
    ├── programs.ts         # Typed Program[] for all 7 programs
    ├── products.ts         # Typed Product[] (v1 placeholders)
    └── faq.ts              # Typed FAQItem[]
```

### 4.3 Quality, SEO & Deployment Criteria
- **Accessibility:** WCAG AA contrast on all text/button combinations; semantic landmarks (`header`, `main`, `footer`); keyboard-accessible mobile menu and FAQ accordion.
- **SEO:** Unique `title` and `description` metadata per route.
- **Verification:** Must pass `npm run build` and `npm run lint` with zero TypeScript or ESLint errors before Vercel deployment.
