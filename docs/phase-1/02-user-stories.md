# Resme Editor — User Stories (Phase 1)

## Persona 1: Aarav — Indian Fresher (Mobile-First, Android Chrome)
1. **Quick Start without Login**
   - *As a fresher on my phone*, I want to open the editor immediately without creating an account so I can start building my resume in seconds.
   - *Acceptance Criteria:* Clicking "Build Your Resume" opens `/editor` with a clean default template and pre-loaded sample/empty state; zero login wall.
2. **Mobile Tabbed Editing & Preview**
   - *As a mobile user*, I want to switch cleanly between the form and the live resume preview so I can check formatting on a 375px screen.
   - *Acceptance Criteria:* Sticky `Edit` / `Preview` tabs at the top on viewports `< 1024px`; tap targets `>= 44px`.
3. **Fresher Section Ordering**
   - *As a fresher with no full-time experience*, I want to hide the Experience section and move Education and Projects to the top so my strengths stand out.
   - *Acceptance Criteria:* Section manager allows toggling visibility and reordering sections; preview and PDF update immediately.
4. **A4 PDF Download without Watermark**
   - *As an Indian applicant*, I want to download an A4 PDF with real selectable text and no watermark so I can upload it to Naukri, LinkedIn, and campus portals.
   - *Acceptance Criteria:* PDF defaults to A4; text is selectable and copies in reading order; zero watermarks.

## Persona 2: Priya — Working Professional (Desktop + Mobile)
5. **Switch Templates Without Losing Data**
   - *As a Business Analyst*, I want to try 4–5 different templates (e.g., `Mumbai`, `Bengaluru`, `London`) after typing my details without re-entering anything.
   - *Acceptance Criteria:* Switching templates updates layout/typography instantly while preserving all form fields and section order.
6. **Undo & Auto-Save**
   - *As a busy professional*, I want my edits auto-saved and an Undo button in case I accidentally delete a job entry.
   - *Acceptance Criteria:* Changes persist in `localStorage` across page reloads; Undo reverts the last edit.
7. **JSON Backup & Device Transfer**
   - *As someone who edits on laptop and downloads on phone*, I want to export my resume as a `.json` file and import it later.
   - *Acceptance Criteria:* `Export JSON` downloads a valid `.json` file; `Import JSON` validates schema and restores all data cleanly.

## Persona 3: Rohan — Software Developer Using AI Summary Agent
8. **Privacy-First AI Consent & PII Stripping**
   - *As a privacy-conscious developer*, I want to know what data is sent to AI before my first request, and I don't want my name, phone, or email sent.
   - *Acceptance Criteria:* Consent dialog appears before first AI call; payload inspector/code guarantees `fullName`, `email`, `phone`, `location` are stripped.
9. **Tailor Summary to Job Description**
   - *As an applicant*, I want to paste a job description and have the AI suggest a 3–4 line summary using only my real skills, while warning me about keywords I don't have.
   - *Acceptance Criteria:* Side-by-side diff shows old vs. new summary, clarifying questions (max 3), and `unsupported_keywords`; nothing changes until user clicks `Accept`.
10. **Graceful AI Limit / Offline Fallback**
    - *As a user*, if the free AI limit is reached or I'm offline, I want a clear message and the ability to keep editing and downloading normally.
    - *Acceptance Criteria:* Clear non-blocking error banner on `429`/network failure; manual editing, ATS checker, and PDF/DOCX export remain 100% functional.

## Persona 4: Meera — Job Seeker Using ATS Checker
11. **Free ATS Readiness Check**
    - *As a job seeker*, I want to paste a job description and see which keywords are missing, which bullets lack metrics, and how to fix them.
    - *Acceptance Criteria:* ATS Checker runs locally in `< 200ms`, displays an estimated score (with disclaimer), and lists each issue with a concrete fix.

## Persona 5: Organic Search Visitor (SEO & Content)
12. **Role-Specific Resume Examples**
    - *As a QA Tester searching Google*, I want to view a realistic QA Tester resume example and click "Use this example" to load it into the editor.
    - *Acceptance Criteria:* `/examples/qa-tester` renders static HTML with structured data, a clear ATS-friendly example, and a one-click "Use in Editor" button.
