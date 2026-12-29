export interface RoleExample {
  slug: string;
  role: string;
  templateId: string;
  headline: string;
  summary: string;
  skills: string[];
  bullets: string[];
  education: string;
  tip: string;
}

export const ROLE_EXAMPLES: RoleExample[] = [
  {
    slug: 'qa-tester',
    role: 'QA Tester',
    templateId: '22-qa-engineer',
    headline: 'QA Engineer (Manual & Automation)',
    summary:
      'Detail-oriented QA Engineer with 3+ years of experience in functional, regression, and API testing. Automated 120+ end-to-end test cases using Playwright and Postman, cutting post-release defects by 35%.',
    skills: ['Manual Testing', 'Automation Testing', 'Playwright', 'Selenium', 'Postman', 'API Testing', 'SQL', 'JIRA'],
    bullets: [
      'Designed and executed 350+ functional, smoke, and regression test cases across web and mobile releases.',
      'Automated 120+ critical checkout and login flows in Playwright, reducing manual regression effort by 60%.',
      'Validated REST APIs using Postman and SQL queries to catch data mismatches before production deployment.',
    ],
    education: 'B.Tech in Computer Science / Information Technology',
    tip: 'Always list both your testing methodology (regression, smoke, API) and the exact tools (JIRA, Postman, Playwright, SQL).',
  },
  {
    slug: 'software-developer',
    role: 'Software Developer',
    templateId: '21-developer',
    headline: 'Full-Stack Software Developer',
    summary:
      'Full-stack software developer with 3+ years of experience building scalable React, Node.js, and SQL applications. Reduced checkout API p95 latency by 38% and delivered 18 production releases with zero P1 rollbacks.',
    skills: ['TypeScript', 'JavaScript', 'React', 'Node.js', 'SQL', 'PostgreSQL', 'Redis', 'Docker', 'Git'],
    bullets: [
      'Built responsive TypeScript and React dashboard modules serving 45,000+ monthly active users.',
      'Optimized PostgreSQL indexes and added Redis caching, lowering p95 API latency from 420ms to 165ms.',
      'Wrote unit and integration tests using Vitest, raising core service coverage from 54% to 89%.',
    ],
    education: 'B.Tech / B.E. in Computer Science & Engineering',
    tip: 'Highlight measurable impact (latency, users, uptime, test coverage) instead of only listing frameworks.',
  },
  {
    slug: 'business-analyst',
    role: 'Business Analyst',
    templateId: '35-business-analyst',
    headline: 'Business Analyst (Agile & BI)',
    summary:
      'Structured Business Analyst with 4+ years translating stakeholder goals into BRDs, user stories, process maps, and SQL/Power BI dashboards that improved operational efficiency by 22%.',
    skills: ['Requirements Gathering', 'BRD / FRD', 'User Stories', 'SQL', 'Power BI', 'Process Mapping', 'Agile & JIRA'],
    bullets: [
      'Elicited and documented requirements for 12+ enterprise releases, cutting rework during UAT by 30%.',
      'Built automated Power BI executive dashboards tracking revenue variance, SLA adherence, and churn.',
      'Facilitated backlog grooming and sprint demos across product, engineering, and operations teams.',
    ],
    education: 'MBA in Business Analytics / B.Tech',
    tip: 'Show how your documentation and data analysis improved business decisions or saved time.',
  },
  {
    slug: 'fresher',
    role: 'Fresher (B.Tech / Graduate)',
    templateId: '11-student-basic',
    headline: 'Computer Science Graduate (2025 Fresher)',
    summary:
      'Motivated 2025 Computer Science graduate with hands-on internship and academic project experience in web development, SQL databases, and software testing. Ready to contribute reliable work as an entry-level engineer or analyst.',
    skills: ['Java', 'Python', 'HTML', 'CSS', 'JavaScript', 'SQL', 'Git', 'MS Excel', 'Communication'],
    bullets: [
      'Built a Campus Placement Tracker using HTML, JavaScript, and MySQL used by 200+ classmates.',
      'Executed 40+ manual test cases during summer internship and logged reproducible bugs in JIRA.',
      'Maintained 8.6/10 CGPA with coursework in Data Structures, DBMS, and Operating Systems.',
    ],
    education: 'B.Tech / B.Sc. / BCA / B.Com (Fresh Graduate)',
    tip: 'As a fresher, place Education, Projects, and Skills ahead of Experience to showcase what you can build.',
  },
  {
    slug: 'data-analyst',
    role: 'Data Analyst',
    templateId: '23-data-analyst',
    headline: 'Data Analyst (SQL, Python & Power BI)',
    summary:
      'Analytical Data Analyst with 3+ years turning raw business datasets into clear dashboards and actionable insights using SQL, Python, Excel, and Power BI.',
    skills: ['SQL', 'Python', 'Power BI', 'Tableau', 'MS Excel', 'Data Cleaning', 'DAX', 'Statistical Analysis'],
    bullets: [
      'Automated weekly KPI reports using SQL and Power BI, saving 12 analyst hours every week.',
      'Analyzed customer retention cohorts across 180,000+ records to identify top 3 churn drivers.',
      'Cleaned and reconciled multi-source sales data with 99.5% reporting accuracy.',
    ],
    education: 'B.Sc. / B.Tech in Data Science, Statistics, or CS',
    tip: 'Include dataset scale (rows/records) and the business decision your dashboard enabled.',
  },
  {
    slug: 'product-manager',
    role: 'Product Manager',
    templateId: '06-modern-teal',
    headline: 'Product Manager (B2B SaaS)',
    summary:
      'Product Manager with 4+ years launching B2B SaaS and mobile workflows. Increased trial-to-paid conversion from 11% to 15.2% through customer interviews, clear PRDs, and rapid A/B testing.',
    skills: ['Product Strategy', 'Roadmapping', 'PRDs & User Stories', 'A/B Testing', 'Mixpanel', 'SQL', 'JIRA', 'Figma'],
    bullets: [
      'Owned onboarding and billing roadmap, driving ₹2.4 Cr in incremental annual recurring revenue.',
      'Ran 60+ customer discovery interviews and translated findings into prioritized sprint specs.',
      'Analyzed Mixpanel activation funnels to reduce mobile signup drop-off by 19%.',
    ],
    education: 'MBA / B.E. in Information Technology',
    tip: 'Tie every shipped feature to a product metric (activation, retention, conversion, or revenue).',
  },
  {
    slug: 'ui-ux-designer',
    role: 'UI/UX Designer',
    templateId: '27-ui-ux-designer',
    headline: 'UI/UX & Product Designer',
    summary:
      'User-focused UI/UX Designer with 4+ years crafting design systems, wireframes, and interactive prototypes. Improved mobile checkout completion by 32% through usability testing.',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'Design Systems', 'User Research', 'Usability Testing', 'Accessibility'],
    bullets: [
      'Created a reusable Figma component library of 120+ accessible elements adopted by 4 squads.',
      'Conducted 35+ moderated usability sessions that cut mobile onboarding drop-off by 27%.',
      'Collaborated with frontend engineers to maintain pixel accuracy and WCAG 2.2 AA contrast.',
    ],
    education: 'B.Des in Interaction / Communication Design',
    tip: 'Even when using a clean single-column ATS resume, always include a link to your Figma or web portfolio.',
  },
  {
    slug: 'digital-marketing',
    role: 'Digital Marketing Specialist',
    templateId: '37-digital-marketing',
    headline: 'Digital Marketing & Growth Specialist',
    summary:
      'Performance-driven Digital Marketer with 4+ years scaling SEO, Google Ads, Meta Ads, and email automation. Generated 3,200+ qualified leads and raised ROAS from 2.8x to 4.0x.',
    skills: ['SEO', 'Google Ads', 'Meta Ads', 'Google Analytics 4', 'Content Strategy', 'HubSpot CRM', 'Email Marketing'],
    bullets: [
      'Managed ₹40L/year paid search and social budgets while increasing ROAS by 42%.',
      'Grew organic blog sessions by 160% YoY via technical SEO audits and keyword clustering.',
      'Built HubSpot email nurture flows that lifted demo booking conversion by 18%.',
    ],
    education: 'BBA / MBA in Marketing',
    tip: 'Include budget managed, ROAS, traffic growth %, and leads generated to stand out immediately.',
  },
  {
    slug: 'hr-executive',
    role: 'HR Executive',
    templateId: '38-hr-professional',
    headline: 'HR Executive & Talent Operations',
    summary:
      'People-focused HR professional with 5+ years managing onboarding, employee relations, payroll coordination, and labor-law compliance for organizations of 300+ staff.',
    skills: ['Employee Relations', 'Onboarding', 'HR Operations', 'Payroll Coordination', 'Performance Management', 'HRIS'],
    bullets: [
      'Streamlined digital onboarding checklists, cutting new-hire paperwork time by 45%.',
      'Coordinated monthly payroll inputs and attendance reconciliation with 99.8% accuracy.',
      'Organized quarterly engagement surveys and retention initiatives that reduced attrition by 12%.',
    ],
    education: 'MBA in Human Resources',
    tip: 'Specify headcount supported, compliance processes handled, and HRIS/ATS tools used.',
  },
  {
    slug: 'accountant',
    role: 'Accountant',
    templateId: '32-accountant',
    headline: 'Senior Accountant (GST, TDS & Tally)',
    summary:
      'Accurate Senior Accountant with 5+ years managing general ledger, accounts payable/receivable, GST/TDS filings, bank reconciliations, and monthly financial close.',
    skills: ['Tally Prime', 'GST & TDS', 'General Ledger', 'Bank Reconciliation', 'AP / AR', 'MS Excel', 'Zoho Books'],
    bullets: [
      'Closed monthly books 4 days faster by standardizing reconciliation checklists in Excel and Tally.',
      'Filed 100% timely GST returns, TDS statements, and statutory audit schedules with zero penalties.',
      'Processed 600+ vendor invoices monthly while maintaining strict approval controls.',
    ],
    education: 'B.Com (Hons) / CA Inter',
    tip: 'List exact accounting software (Tally Prime, Zoho Books, SAP) and tax frameworks (GST, TDS, IFRS).',
  },
];
