# Resme Editor — Sitemap & Wireframes (Phase 1)

## 1. Sitemap

### Core App & Tools
- `/` — **Home** (Static HTML: hero, CTA, template strip, 3 steps, FAQ, ad slot)
- `/templates` — **Template Gallery** (Static HTML + filter React island: 30 templates across 5 categories, preview modal, "Use Template" -> `/editor?template=<id>`)
- `/editor` — **Resume Editor** (App shell + React island: step-by-step form, live preview, PDF/DOCX export, AI Summary Agent, JSON import/export)
- `/ats-checker` — **Free ATS Checker** (Static HTML + React island: paste/load resume + paste JD, instant rule-based score & fixes)

### Role Examples (Static HTML, 10 Roles at Launch)
- `/examples` — **Examples Hub**
- `/examples/qa-tester` — QA Tester Resume Example
- `/examples/software-developer` — Software Developer Resume Example
- `/examples/business-analyst` — Business Analyst Resume Example
- `/examples/fresher` — Fresher (B.Tech / Graduate) Resume Example
- `/examples/data-analyst` — Data Analyst Resume Example
- `/examples/product-manager` — Product Manager Resume Example
- `/examples/ui-ux-designer` — UI/UX Designer Resume Example
- `/examples/digital-marketing` — Digital Marketing Resume Example
- `/examples/hr-executive` — HR Executive Resume Example
- `/examples/accountant` — Accountant / Finance Resume Example

### Blog Guides (Static HTML, 15 Original Guides)
- `/blog` — **Blog Index**
- `/blog/<slug>` — 15 practical, non-thin guides (ATS formatting, Indian fresher resume guide, action verbs, quantifying impact, 1-page vs 2-page, career gap tips, etc.)

### Trust, Legal & Technical SEO
- `/about` — About Resme Editor
- `/contact` — Contact & Feedback
- `/privacy` — Privacy Policy (localStorage-only storage, ad cookies, AI PII stripping & consent)
- `/terms` — Terms of Service
- `/sitemap-index.xml` — Auto-generated Astro sitemap
- `/robots.txt` — Crawl directives
- `/ads.txt` — Added after ad network approval

---

## 2. Wireframes (Mobile 375px & Desktop 1280px)

### 2.1 Home (`/`)
**Desktop (1280px):**
```text
+------------------------------------------------------------------+
| resme.editor   Templates  Examples  ATS Checker  Blog   [Theme]  |
+------------------------------------------------------------------+
|                                                                  |
|        Build an ATS-Friendly Resume in Under 10 Minutes.         |
|        Free. No Login. No Watermark. Works on Mobile.            |
|                     [ Create My Resume -> ]                      |
|                                                                  |
+------------------------------------------------------------------+
|  [Reserved Ad Slot: 728x90 Leaderboard - min-height: 90px]       |
+------------------------------------------------------------------+
|  Template Previews (Mumbai | Bengaluru | Kyoto | Hyderabad ...)  |
|  [Card]   [Card]   [Card]   [Card]    [View All 30 Templates ->] |
+------------------------------------------------------------------+
|  How It Works in 3 Steps:                                        |
|  1. Pick a Template  |  2. Fill & AI Polish  |  3. Download PDF  |
+------------------------------------------------------------------+
|  FAQ Accordion (ATS safety, privacy, free forever, A4/Letter)    |
+------------------------------------------------------------------+
|  Footer: About | Contact | Privacy | Terms | resmeeditor.com     |
+------------------------------------------------------------------+
```

**Mobile (375px):**
```text
+-----------------------------------+
| resme.editor      [Menu] [Theme]  |
+-----------------------------------+
| Build an ATS-Friendly Resume      |
| in Under 10 Minutes.              |
| Free. No Login. No Watermark.     |
| [     Create My Resume ->     ]   |
+-----------------------------------+
| [Ad Slot: 320x100 min-height]     |
+-----------------------------------+
| Swipeable Template Cards          |
| [ Mumbai ] [ Bengaluru ]          |
+-----------------------------------+
| 3 Steps (Stacked Cards)           |
| FAQ Accordion                     |
| Footer                            |
+-----------------------------------+
```

---

### 2.2 Editor (`/editor`)
**Desktop (1280px):**
```text
+------------------------------------------------------------------+
| resme.editor | Template: [Mumbai v] | [Undo] [JSON v] | [PDF][DOCX]|
+------------------------------------------------------------------+
| LEFT PANE (48% - Form)          | RIGHT PANE (52% - Live Preview)|
|---------------------------------|--------------------------------|
| Steps: [Contact][Summary][Exp]  | Controls: Accent | Font | A4   |
|        [Edu][Skills][Proj]...   |           Spacing | 1/2 Pages  |
|---------------------------------|--------------------------------|
| [Section: Summary]              | +----------------------------+ |
| +-----------------------------+ | | AARAV SHARMA               | |
| | Textarea...                 | | | Software Engineer          | |
| +-----------------------------+ | | aarav@email.com | +91...   | |
| AI Agent (Consent + PII-free):  | |                            | |
| [Fix Grammar] [Improve]         | | SUMMARY                    | |
| [Write from Details] [Tailor JD]| | ...                        | |
|                                 | | EXPERIENCE                 | |
| [Manage Sections: Reorder/Hide] | | ...                        | |
| [< Prev]              [Next >]  | +----------------------------+ |
+------------------------------------------------------------------+
|  (24px+ gap)                                                     |
|  [Reserved Ad Slot: 728x90 — Below Editor, away from buttons]    |
+------------------------------------------------------------------+
```

**Mobile (375px):**
```text
+-----------------------------------+
| resme.editor   [Undo] [Download]  |
+-----------------------------------+
| [   Edit Form   ] | [  Preview  ] |  <-- Sticky Tabs (44px+ height)
+-----------------------------------+
| Step Pills: Contact > Summary >   |
|-----------------------------------|
| Active Form Card                  |
| (Large inputs, 44px+ tap targets) |
|                                   |
| [< Prev Step]      [Next Step >]  |
+-----------------------------------+
| (24px+ gap)                       |
| [Ad Slot: 320x100 below editor]   |
+-----------------------------------+
```

---

### 2.3 ATS Checker (`/ats-checker`)
```text
+------------------------------------------------------------------+
| Free ATS Readiness Checker (Estimate — Runs 100% in Browser)     |
+------------------------------------------------------------------+
| Left: Resume Input              | Right: Results & Fixes         |
| [Load from My Editor]           | Score: 74 / 100 (Estimate)     |
| or Paste Resume Text            | [x] Missing metrics in 3 bullets|
|                                 |     Fix: Add %, counts, or ₹/$ |
| Optional: Paste Job Description | [!] Weak verbs: "worked on"    |
| [ Analyze Resume -> ]           | Keyword Match: 8 / 12 matched  |
+------------------------------------------------------------------+
| [Reserved Ad Slot: below results, away from Analyze button]      |
+------------------------------------------------------------------+
```
