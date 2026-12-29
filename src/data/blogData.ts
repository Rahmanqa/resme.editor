export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-make-ats-friendly-resume',
    title: 'How to Make an ATS-Friendly Resume (Simple Checklist)',
    description: 'Learn the exact single-column structure, standard headings, and font rules that help Applicant Tracking Systems read your resume accurately.',
    category: 'ATS Tips',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Use a Clean Single-Column Layout',
        paragraphs: [
          'Most Applicant Tracking Systems read resumes left to right, top to bottom. Two-column sidebars, tables, and text boxes can scramble the reading order of your job titles and dates.',
          'Stick to one clean column with standard section headings such as Summary, Experience, Education, Skills, Projects, and Certifications.',
        ],
      },
      {
        heading: 'Avoid Graphics, Photos, and Skill Bars',
        paragraphs: [
          'Visual progress bars and star ratings cannot be parsed by resume scanners. Instead of saying "Python — 4/5 stars", simply list Python in your Skills section and show how you used it in a bullet point.',
          'Keep your contact details (email, phone, LinkedIn) inside the main body of the page — never inside a PDF header or footer region.',
        ],
      },
      {
        heading: 'Check Selectable Text Before Uploading',
        paragraphs: [
          'Always export a real selectable-text PDF or clean DOCX file — never a screenshot or flattened image. Try highlighting and copying your name, email, and experience bullets to verify the order.',
        ],
      },
    ],
  },
  {
    slug: 'indian-fresher-resume-guide',
    title: 'Resume Format for Freshers in India: Step-by-Step Guide',
    description: 'How B.Tech, BCA, B.Com, and MBA freshers in India can build a strong 1-page resume with zero full-time experience.',
    category: 'Freshers',
    readTime: '5 min read',
    sections: [
      {
        heading: 'Lead with Education, Projects, and Skills',
        paragraphs: [
          'When you have little or no full-time experience, put Education and Projects near the top so recruiters immediately see your foundation and practical work.',
          'Include your degree, college name, graduation year, and CGPA or percentage (if 7.0+ CGPA or 70%+).',
        ],
      },
      {
        heading: 'Turn Academic Projects into Proof',
        paragraphs: [
          'Describe the problem you solved, the exact tools you used, and the result. Even a college portal or mini-app built for 50 classmates proves initiative and execution.',
        ],
      },
      {
        heading: 'Keep It to One Crisp Page (A4)',
        paragraphs: [
          'In India, A4 is the standard page size. Avoid adding declarations, hobbies lists, or references at the bottom unless an employer specifically requests them.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-write-resume-summary',
    title: 'How to Write a Professional Resume Summary (With Examples)',
    description: 'Write a crisp 3–4 line summary under 70 words without fluff words like hardworking or passionate.',
    category: 'Writing',
    readTime: '3 min read',
    sections: [
      {
        heading: 'Use the 3-Part Summary Formula',
        paragraphs: [
          'Line 1: Your target role and years of experience (or degree if fresher). Line 2: Top 3–4 core skills relevant to the job. Line 3: One concrete, measurable achievement.',
          'Keep the total length under 70 words so recruiters can scan it in under 5 seconds.',
        ],
      },
      {
        heading: 'Skip First-Person Pronouns and Empty Buzzwords',
        paragraphs: [
          'Avoid "I", "me", "my", and vague claims like "hardworking team player" or "passionate go-getter". Replace them with specific tools, domains, and real outcomes.',
        ],
      },
    ],
  },
  {
    slug: 'strong-action-verbs-for-resume',
    title: '40+ Strong Action Verbs to Replace Weak Resume Phrases',
    description: 'Stop writing "responsible for" and "worked on". Upgrade your bullets with verbs that show ownership and results.',
    category: 'Writing',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Why Weak Verbs Hurt Your Resume',
        paragraphs: [
          'Phrases like "responsible for", "helped with", and "duties included" describe a job description rather than what you actually achieved.',
        ],
      },
      {
        heading: 'Stronger Replacements by Category',
        paragraphs: [
          'For building & shipping: Built, Developed, Designed, Launched, Architected, Automated. For improving results: Reduced, Increased, Accelerated, Streamlined, Optimized, Cut.',
          'For leadership & teamwork: Led, Coordinated, Mentored, Facilitated, Negotiated, Partnered.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-quantify-resume-achievements',
    title: 'How to Add Numbers and Metrics to Your Resume Bullets',
    description: 'Learn how to turn plain duties into measurable achievements — even if you do not work in sales.',
    category: 'Writing',
    readTime: '4 min read',
    sections: [
      {
        heading: 'What Counts as a Metric?',
        paragraphs: [
          'Metrics are not just revenue. Use percentages (cut bugs by 35%), time saved (reduced report prep from 6 hours to 1 hour), volume (processed 500+ tickets monthly), or scale (used by 40,000+ customers).',
        ],
      },
      {
        heading: 'Never Invent Numbers',
        paragraphs: [
          'Use only accurate numbers you can explain confidently in an interview. If you do not know an exact percentage, describe concrete scope such as team size, frequency, or number of releases.',
        ],
      },
    ],
  },
  {
    slug: 'one-page-vs-two-page-resume',
    title: 'One-Page vs Two-Page Resume: Which Should You Choose?',
    description: 'Simple rule of thumb for deciding whether your resume should fit on 1 page or 2 pages.',
    category: 'Formatting',
    readTime: '3 min read',
    sections: [
      {
        heading: 'When to Use One Page',
        paragraphs: [
          'Freshers, interns, and professionals with under 5 years of relevant experience should almost always use a crisp 1-page resume. It forces every line to earn its place.',
        ],
      },
      {
        heading: 'When Two Pages Make Sense',
        paragraphs: [
          'If you have 6+ years of experience, multiple leadership roles, or extensive relevant projects and certifications, a clean 2-page resume prevents tiny unreadable fonts.',
        ],
      },
    ],
  },
  {
    slug: 'pdf-vs-docx-resume-format',
    title: 'PDF vs DOCX Resume: Which Format Is Better for ATS?',
    description: 'Understand when to upload a selectable-text PDF and when an editable Word DOCX file is safer.',
    category: 'Formatting',
    readTime: '3 min read',
    sections: [
      {
        heading: 'Selectable-Text PDF (Best Default)',
        paragraphs: [
          'PDF preserves your exact fonts, spacing, and alignment on every phone and laptop. Always verify that the text inside your PDF can be highlighted and copied cleanly.',
        ],
      },
      {
        heading: 'When to Use DOCX',
        paragraphs: [
          'If a job portal explicitly asks for Microsoft Word (.docx) or a recruiter wants to reformat your resume for a client submission, send the clean single-column DOCX export.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-tailor-resume-to-job-description',
    title: 'How to Tailor Your Resume to a Job Description in 10 Minutes',
    description: 'Match real keywords honestly without keyword stuffing or lying about skills you do not have.',
    category: 'ATS Tips',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Spot the Top 5–8 Repeated Skills',
        paragraphs: [
          'Scan the job description for repeated tools, methods, and qualifications. Compare them against your own resume using a free ATS keyword checker.',
        ],
      },
      {
        heading: 'Only Add Truthful Keywords',
        paragraphs: [
          'If you genuinely used a tool or skill, mirror the exact term used in the job description (for example, "API Testing" instead of only "Testing"). Never add skills you cannot discuss in an interview.',
        ],
      },
    ],
  },
  {
    slug: 'best-fonts-for-ats-resume',
    title: '5 Best ATS-Safe Fonts for Professional Resumes',
    description: 'Readable, modern sans-serif and classic serif fonts that look crisp on screen and print cleanly.',
    category: 'Formatting',
    readTime: '3 min read',
    sections: [
      {
        heading: 'Modern Sans-Serif Options',
        paragraphs: [
          'Inter, Carlito (Calibri-style), IBM Plex Sans, and Source Sans 3 are clean, spacious, and easy to read on both mobile screens and desktop monitors.',
        ],
      },
      {
        heading: 'Classic Serif Option',
        paragraphs: [
          'Liberation Serif (Times-style) works well for finance, consulting, legal, banking, and academic resumes where a traditional tone fits best.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-explain-career-gap-resume',
    title: 'How to Handle a Career Gap on Your Resume Confidently',
    description: 'Practical ways to present career breaks, caregiving, upskilling, or return-to-work timelines honestly.',
    category: 'Career Tips',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Keep Dates Clear and Consistent',
        paragraphs: [
          'Use consistent month-year or year formatting. Trying to hide gaps with messy formatting often raises more questions than being straightforward.',
        ],
      },
      {
        heading: 'Highlight Upskilling or Independent Work',
        paragraphs: [
          'If you completed certifications, freelance projects, volunteering, or self-study during your break, list them concisely under Projects or Certifications to show momentum.',
        ],
      },
    ],
  },
  {
    slug: 'common-resume-mistakes-freshers-make',
    title: '7 Common Resume Mistakes Freshers Make (And How to Fix Them)',
    description: 'Avoid typos, generic objectives, cluttered templates, and missing project links.',
    category: 'Freshers',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Generic Career Objective Paragraphs',
        paragraphs: [
          'Replace "Seeking a challenging role in a reputed organization" with a specific headline and 2–3 lines naming your degree, key skills, and best project.',
        ],
      },
      {
        heading: 'Unprofessional Email & Missing File Name',
        paragraphs: [
          'Use a clean email based on your name, and save your file as Firstname-Lastname-Resume.pdf instead of resume_final_v2.pdf.',
        ],
      },
    ],
  },
  {
    slug: 'qa-tester-resume-skills-checklist',
    title: 'Top Skills to Put on a QA Tester Resume (Manual & Automation)',
    description: 'A practical breakdown of manual, API, automation, and process skills hiring managers look for.',
    category: 'Role Guides',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Manual & Process Fundamentals',
        paragraphs: [
          'Include Test Case Design, Functional Testing, Smoke & Regression Testing, Bug Reporting, STLC, Agile/Scrum, and JIRA.',
        ],
      },
      {
        heading: 'Automation & API Skills',
        paragraphs: [
          'Highlight tools you have hands-on experience with: Postman, REST API Testing, SQL validation, Playwright, Selenium, or Cypress.',
        ],
      },
    ],
  },
  {
    slug: 'software-developer-resume-tips',
    title: 'Software Developer Resume Tips: Projects, Stack & Impact',
    description: 'How to organize your tech stack, GitHub projects, and engineering bullets so recruiters call you back.',
    category: 'Role Guides',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Group Your Skills Clearly',
        paragraphs: [
          'Separate languages/frameworks from databases, cloud, and testing tools so a recruiter can confirm your stack in 3 seconds.',
        ],
      },
      {
        heading: 'Focus on Engineering Outcomes',
        paragraphs: [
          'Mention performance gains, reliability, test coverage, CI/CD speed, or user scale rather than repeating routine ticket descriptions.',
        ],
      },
    ],
  },
  {
    slug: 'business-analyst-resume-tips',
    title: 'How to Structure a Business Analyst Resume That Stands Out',
    description: 'Balance stakeholder communication, Agile documentation, and SQL/BI analytics on one clean page.',
    category: 'Role Guides',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Blend Business & Data Skills',
        paragraphs: [
          'Great BA resumes pair requirements skills (BRD, FRD, User Stories, UAT, Process Mapping) with practical data tools (SQL, Excel, Power BI, Tableau).',
        ],
      },
      {
        heading: 'Show Process Improvements',
        paragraphs: [
          'Explain how your documentation or dashboard saved time, reduced rework, or helped stakeholders make faster decisions.',
        ],
      },
    ],
  },
  {
    slug: 'a4-vs-us-letter-resume-size',
    title: 'A4 vs US Letter Resume Size: Which Should You Use?',
    description: 'Pick the right page size for India, Europe, UK, Gulf countries, US, and Canada.',
    category: 'Formatting',
    readTime: '2 min read',
    sections: [
      {
        heading: 'Use A4 for India & Most of the World',
        paragraphs: [
          'A4 (210 × 297 mm) is the default paper size in India, the UK, Europe, Australia, Singapore, and the Middle East.',
        ],
      },
      {
        heading: 'Use US Letter for USA & Canada',
        paragraphs: [
          'When applying to jobs in the United States or Canada, switch the editor page size dropdown to Letter (8.5 × 11 in) before downloading your PDF or DOCX.',
        ],
      },
    ],
  },
];
