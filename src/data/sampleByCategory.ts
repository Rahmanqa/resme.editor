import type { ResumeData } from '../types/resume';
import type { TemplateCategory, TemplateConfig } from '../types/template';

const BASE_SECTIONS: ResumeData['sectionOrder'] = [
  { id: 'summary', visible: true },
  { id: 'experience', visible: true },
  { id: 'education', visible: true },
  { id: 'skills', visible: true },
  { id: 'projects', visible: true },
  { id: 'certifications', visible: true },
  { id: 'languages', visible: true },
];

function makeSample(partial: Omit<ResumeData, 'schemaVersion' | 'updatedAt' | 'sectionOrder' | 'settings'>): ResumeData {
  return {
    schemaVersion: 1,
    updatedAt: new Date().toISOString(),
    ...partial,
    sectionOrder: BASE_SECTIONS.map((s) => ({ ...s })),
    settings: {
      templateId: '01-classic-black',
      accentColor: '#111111',
      fontId: 'liberation-serif',
      spacing: 'standard',
      pageSize: 'A4',
      pageTarget: 1,
    },
  };
}

export const SAMPLE_RESUMES_BY_CATEGORY: Record<TemplateCategory, ResumeData> = {
  classic: makeSample({
    contact: {
      fullName: 'Vikram Deshmukh',
      headline: 'Operations & Administration Manager',
      email: 'vikram.sample@example.com',
      phone: '+91 98200 11223',
      location: 'Mumbai, India',
      linkedin: 'linkedin.com/in/vikram-sample',
      github: '',
      website: '',
    },
    summary:
      'Detail-oriented Operations Manager with 6+ years of experience streamlining vendor procurement, office administration, and cross-functional reporting. Reduced annual overhead costs by 14% while maintaining 99% SLA compliance.',
    experience: [
      {
        id: 'cl-exp-1',
        role: 'Operations Manager',
        company: 'Apex Corporate Services',
        location: 'Mumbai, India',
        startDate: 'Mar 2022',
        endDate: 'Present',
        current: true,
        bullets: [
          'Managed vendor contracts and annual budgets exceeding ₹1.8 Cr across 3 regional offices.',
          'Standardized SOP documentation and weekly KPI dashboards, cutting reporting time by 35%.',
          'Led a 12-member administration team with 96% internal stakeholder satisfaction.',
        ],
      },
      {
        id: 'cl-exp-2',
        role: 'Senior Operations Executive',
        company: 'MetroBusiness Solutions',
        location: 'Pune, India',
        startDate: 'Jun 2019',
        endDate: 'Feb 2022',
        current: false,
        bullets: [
          'Coordinated procurement workflows and reduced purchase-order turnaround from 7 days to 3 days.',
          'Negotiated service agreements with 15+ suppliers, saving ₹18L annually.',
        ],
      },
    ],
    education: [
      {
        id: 'cl-edu-1',
        degree: 'MBA in Operations Management',
        institution: 'Symbiosis Institute of Business Management',
        location: 'Pune, India',
        startDate: '2017',
        endDate: '2019',
        grade: '8.4 / 10 CGPA',
        highlights: [],
      },
    ],
    skills: [
      {
        id: 'cl-sk-1',
        category: 'Core Competencies',
        items: ['Operations Management', 'Vendor Negotiation', 'Budget Planning', 'SOP Design', 'Stakeholder Management'],
      },
      {
        id: 'cl-sk-2',
        category: 'Tools',
        items: ['MS Excel', 'SAP', 'PowerPoint', 'ERP Systems', 'Zoho Books'],
      },
    ],
    projects: [
      {
        id: 'cl-pr-1',
        name: 'Multi-Branch Vendor Consolidation',
        techStack: 'Excel, ERP',
        link: '',
        startDate: '2023',
        endDate: '2024',
        bullets: ['Consolidated 42 regional vendors into 18 preferred partners, improving delivery reliability by 22%.'],
      },
    ],
    certifications: [
      {
        id: 'cl-ce-1',
        name: 'Six Sigma Green Belt',
        issuer: 'ASQ',
        date: '2023',
        credentialId: '',
      },
    ],
    languages: [
      { id: 'cl-lg-1', language: 'English', proficiency: 'Fluent' },
      { id: 'cl-lg-2', language: 'Hindi', proficiency: 'Native' },
    ],
  }),

  modern: makeSample({
    contact: {
      fullName: 'Neha Kulkarni',
      headline: 'Product Manager',
      email: 'neha.sample@example.com',
      phone: '+91 98450 33445',
      location: 'Bengaluru, India',
      linkedin: 'linkedin.com/in/neha-sample',
      github: '',
      website: '',
    },
    summary:
      'Product Manager with 4+ years of experience launching B2B SaaS and mobile workflows. Grew self-serve activation by 28% and led cross-functional engineering, design, and analytics squads to ship 20+ customer-facing features.',
    experience: [
      {
        id: 'md-exp-1',
        role: 'Product Manager',
        company: 'CloudPulse SaaS',
        location: 'Bengaluru, India',
        startDate: 'Jan 2023',
        endDate: 'Present',
        current: true,
        bullets: [
          'Owned onboarding and billing roadmap, increasing trial-to-paid conversion from 11% to 15.2%.',
          'Conducted 60+ user interviews and translated insights into prioritized PRDs and sprint goals.',
          'Partnered with growth and marketing to drive ₹2.4 Cr in incremental ARR.',
        ],
      },
      {
        id: 'md-exp-2',
        role: 'Associate Product Manager',
        company: 'NovaPay Technologies',
        location: 'Hyderabad, India',
        startDate: 'Jul 2021',
        endDate: 'Dec 2022',
        current: false,
        bullets: [
          'Defined analytics funnels in Mixpanel to cut checkout drop-off by 19%.',
          'Coordinated bi-weekly release notes and internal enablement for 40+ support reps.',
        ],
      },
    ],
    education: [
      {
        id: 'md-edu-1',
        degree: 'B.E. in Information Technology',
        institution: 'RV College of Engineering',
        location: 'Bengaluru, India',
        startDate: '2017',
        endDate: '2021',
        grade: '8.5 / 10 CGPA',
        highlights: [],
      },
    ],
    skills: [
      {
        id: 'md-sk-1',
        category: 'Product Skills',
        items: ['Product Strategy', 'Roadmapping', 'PRDs & User Stories', 'A/B Testing', 'Agile & Scrum'],
      },
      {
        id: 'md-sk-2',
        category: 'Analytics & Tools',
        items: ['Mixpanel', 'Amplitude', 'SQL', 'JIRA', 'Figma', 'Notion'],
      },
    ],
    projects: [
      {
        id: 'md-pr-1',
        name: 'Self-Serve Onboarding Revamp',
        techStack: 'Mixpanel, Figma, JIRA',
        link: '',
        startDate: '2024',
        endDate: '2024',
        bullets: ['Redesigned 5-step setup into a 2-minute interactive checklist, lifting D7 retention by 18%.'],
      },
    ],
    certifications: [
      {
        id: 'md-ce-1',
        name: 'Certified Scrum Product Owner (CSPO)',
        issuer: 'Scrum Alliance',
        date: '2023',
        credentialId: '',
      },
    ],
    languages: [
      { id: 'md-lg-1', language: 'English', proficiency: 'Fluent' },
      { id: 'md-lg-2', language: 'Kannada', proficiency: 'Native' },
    ],
  }),

  fresher: makeSample({
    contact: {
      fullName: 'Ananya Verma',
      headline: 'Computer Science Graduate (2025 Fresher)',
      email: 'ananya.sample@example.com',
      phone: '+91 98711 22334',
      location: 'Noida, India',
      linkedin: 'linkedin.com/in/ananya-sample',
      github: 'github.com/ananya-sample',
      website: '',
    },
    summary:
      'Motivated 2025 Computer Science graduate with hands-on internship and academic project experience in web development, SQL databases, and software testing. Eager to contribute clean, reliable work as an entry-level engineer or analyst.',
    experience: [
      {
        id: 'fr-exp-1',
        role: 'Summer Intern',
        company: 'BrightByte Labs',
        location: 'Noida, India',
        startDate: 'May 2024',
        endDate: 'Jul 2024',
        current: false,
        bullets: [
          'Built responsive web forms and validated 40+ manual test cases for a student portal.',
          'Documented bug reports in JIRA with clear reproduction steps and screenshots.',
        ],
      },
    ],
    education: [
      {
        id: 'fr-edu-1',
        degree: 'B.Tech in Computer Science & Engineering',
        institution: 'ABES Engineering College',
        location: 'Ghaziabad, India',
        startDate: '2021',
        endDate: '2025',
        grade: '8.6 / 10 CGPA',
        highlights: ['Relevant Coursework: Data Structures, DBMS, Operating Systems, Software Engineering'],
      },
      {
        id: 'fr-edu-2',
        degree: 'Senior Secondary (Class XII, CBSE)',
        institution: 'Delhi Public School',
        location: 'Noida, India',
        startDate: '2020',
        endDate: '2021',
        grade: '92.4%',
        highlights: [],
      },
    ],
    skills: [
      {
        id: 'fr-sk-1',
        category: 'Technical Skills',
        items: ['Java', 'Python', 'HTML', 'CSS', 'JavaScript', 'SQL'],
      },
      {
        id: 'fr-sk-2',
        category: 'Tools & Soft Skills',
        items: ['Git', 'VS Code', 'MS Excel', 'Communication', 'Problem Solving', 'Teamwork'],
      },
    ],
    projects: [
      {
        id: 'fr-pr-1',
        name: 'Campus Placement Tracker',
        techStack: 'HTML, CSS, JavaScript, MySQL',
        link: '',
        startDate: 'Jan 2025',
        endDate: 'Apr 2025',
        bullets: [
          'Developed a web tracker allowing 200+ students to browse eligibility criteria and upcoming drive dates.',
        ],
      },
      {
        id: 'fr-pr-2',
        name: 'Student Attendance Dashboard',
        techStack: 'Python, SQLite',
        link: '',
        startDate: 'Aug 2024',
        endDate: 'Nov 2024',
        bullets: ['Created automated attendance reports and shortage alerts for 3 faculty departments.'],
      },
    ],
    certifications: [
      {
        id: 'fr-ce-1',
        name: 'SQL & Relational Databases Certification',
        issuer: 'Coursera',
        date: '2024',
        credentialId: '',
      },
    ],
    languages: [
      { id: 'fr-lg-1', language: 'English', proficiency: 'Fluent' },
      { id: 'fr-lg-2', language: 'Hindi', proficiency: 'Native' },
    ],
  }),

  executive: makeSample({
    contact: {
      fullName: 'Rajeshwari Iyer',
      headline: 'VP of Operations & Strategy',
      email: 'rajeshwari.sample@example.com',
      phone: '+91 98100 55667',
      location: 'Gurugram, India',
      linkedin: 'linkedin.com/in/rajeshwari-sample',
      github: '',
      website: '',
    },
    summary:
      'Senior Executive with 15+ years leading multi-region P&L, enterprise transformation, and 250+ person operations organizations. Scaled annual business revenue from ₹45 Cr to ₹140 Cr while improving EBITDA margin by 6.5%.',
    experience: [
      {
        id: 'ex-exp-1',
        role: 'Vice President — Operations & Strategy',
        company: 'Vanguard Industrial Group',
        location: 'Gurugram, India',
        startDate: 'Apr 2020',
        endDate: 'Present',
        current: true,
        bullets: [
          'Direct P&L accountability for ₹140 Cr regional business spanning 6 operating hubs across India.',
          'Spearheaded digital supply-chain overhaul that cut cycle time by 31% and unlocked ₹12 Cr in working capital.',
          'Built leadership bench across Operations, Procurement, and Quality with 94% executive retention.',
        ],
      },
      {
        id: 'ex-exp-2',
        role: 'Senior Director — Business Operations',
        company: 'Meridian Logistics Ltd.',
        location: 'Mumbai, India',
        startDate: '2015',
        endDate: '2020',
        current: false,
        bullets: [
          'Expanded enterprise account portfolio by 45% through strategic SLA redesign and executive governance.',
          'Managed annual CAPEX budgets of ₹35 Cr with zero cost overruns across 4 consecutive years.',
        ],
      },
    ],
    education: [
      {
        id: 'ex-edu-1',
        degree: 'PGDM (Executive MBA)',
        institution: 'Indian Institute of Management, Indore',
        location: 'Indore, India',
        startDate: '2013',
        endDate: '2015',
        grade: '',
        highlights: [],
      },
    ],
    skills: [
      {
        id: 'ex-sk-1',
        category: 'Executive Leadership',
        items: ['P&L Ownership', 'Board Reporting', 'Corporate Strategy', 'Change Management', 'M&A Integration'],
      },
      {
        id: 'ex-sk-2',
        category: 'Operational Excellence',
        items: ['Supply Chain Transformation', 'Risk Governance', 'Cost Optimization', 'KPI Frameworks'],
      },
    ],
    projects: [],
    certifications: [
      {
        id: 'ex-ce-1',
        name: 'Strategic Leadership Program',
        issuer: 'ISB Hyderabad',
        date: '2022',
        credentialId: '',
      },
    ],
    languages: [
      { id: 'ex-lg-1', language: 'English', proficiency: 'Fluent' },
      { id: 'ex-lg-2', language: 'Tamil', proficiency: 'Native' },
    ],
  }),

  technical: makeSample({
    contact: {
      fullName: 'Aarav Sharma',
      headline: 'Software Engineer (Full-Stack)',
      email: 'aarav.sample@example.com',
      phone: '+91 98765 43210',
      location: 'Bengaluru, India',
      linkedin: 'linkedin.com/in/aarav-sample',
      github: 'github.com/aarav-sample',
      website: '',
    },
    summary:
      'Full-stack software engineer with 3+ years of experience building scalable React, Node.js, and SQL applications. Reduced checkout API p95 latency by 38% and automated regression suites covering 140+ endpoints.',
    experience: [
      {
        id: 'tc-exp-1',
        role: 'Software Engineer',
        company: 'FinStack Technologies',
        location: 'Bengaluru, India',
        startDate: 'Jul 2023',
        endDate: 'Present',
        current: true,
        bullets: [
          'Built responsive TypeScript and React dashboard features used by 45,000+ monthly active merchants.',
          'Cut API p95 response latency from 420ms to 165ms using Redis caching and SQL indexing.',
          'Shipped 18 production releases with automated CI/CD pipelines and zero P1 rollbacks.',
        ],
      },
    ],
    education: [
      {
        id: 'tc-edu-1',
        degree: 'B.Tech in Computer Science & Engineering',
        institution: 'NIT Surathkal',
        location: 'Karnataka, India',
        startDate: '2019',
        endDate: '2023',
        grade: '8.7 / 10 CGPA',
        highlights: [],
      },
    ],
    skills: [
      {
        id: 'tc-sk-1',
        category: 'Languages & Frameworks',
        items: ['TypeScript', 'JavaScript', 'React', 'Node.js', 'SQL', 'Python'],
      },
      {
        id: 'tc-sk-2',
        category: 'Cloud & Testing',
        items: ['PostgreSQL', 'Redis', 'Docker', 'AWS', 'Playwright', 'Git'],
      },
    ],
    projects: [
      {
        id: 'tc-pr-1',
        name: 'QuickBill — GST Invoice Generator',
        techStack: 'React, TypeScript, IndexedDB',
        link: 'github.com/aarav-sample/quickbill',
        startDate: 'Oct 2024',
        endDate: 'Dec 2024',
        bullets: ['Created an offline-first GST invoice app supporting INR formatting and instant PDF export.'],
      },
    ],
    certifications: [
      {
        id: 'tc-ce-1',
        name: 'AWS Certified Cloud Practitioner',
        issuer: 'Amazon Web Services',
        date: 'Aug 2024',
        credentialId: 'AWS-CCP-2024',
      },
    ],
    languages: [
      { id: 'tc-lg-1', language: 'English', proficiency: 'Fluent' },
      { id: 'tc-lg-2', language: 'Hindi', proficiency: 'Native' },
    ],
  }),

  creative: makeSample({
    contact: {
      fullName: 'Meera Kapoor',
      headline: 'UI/UX & Brand Designer',
      email: 'meera.sample@example.com',
      phone: '+91 98201 44556',
      location: 'Mumbai, India',
      linkedin: 'linkedin.com/in/meera-sample',
      github: '',
      website: 'meera-design.example.com',
    },
    summary:
      'User-focused UI/UX and visual designer with 4+ years of experience crafting design systems, mobile apps, and brand identities. Improved checkout task completion by 32% through rapid prototyping and usability testing.',
    experience: [
      {
        id: 'cr-exp-1',
        role: 'Senior UI/UX Designer',
        company: 'Studio PixelCraft',
        location: 'Mumbai, India',
        startDate: 'Feb 2023',
        endDate: 'Present',
        current: true,
        bullets: [
          'Built a reusable Figma design system of 120+ accessible components used by 4 product squads.',
          'Led usability testing with 35+ customers, cutting mobile onboarding drop-off by 27%.',
          'Created cohesive brand guidelines, social templates, and campaign visuals for 10+ launches.',
        ],
      },
    ],
    education: [
      {
        id: 'cr-edu-1',
        degree: 'B.Des in Communication Design',
        institution: 'National Institute of Design',
        location: 'Ahmedabad, India',
        startDate: '2017',
        endDate: '2021',
        grade: '8.8 / 10 CGPA',
        highlights: [],
      },
    ],
    skills: [
      {
        id: 'cr-sk-1',
        category: 'Design Skills',
        items: ['UI/UX Design', 'Wireframing', 'Design Systems', 'Brand Identity', 'Typography', 'Usability Testing'],
      },
      {
        id: 'cr-sk-2',
        category: 'Tools',
        items: ['Figma', 'Adobe Photoshop', 'Illustrator', 'Premiere Pro', 'Canva', 'Webflow'],
      },
    ],
    projects: [
      {
        id: 'cr-pr-1',
        name: 'FinEase Mobile Banking Redesign',
        techStack: 'Figma, Maze',
        link: '',
        startDate: '2024',
        endDate: '2024',
        bullets: ['Simplified bill-pay flows from 6 screens to 2, achieving 94% first-try task success.'],
      },
    ],
    certifications: [
      {
        id: 'cr-ce-1',
        name: 'Google UX Design Certificate',
        issuer: 'Google',
        date: '2023',
        credentialId: '',
      },
    ],
    languages: [
      { id: 'cr-lg-1', language: 'English', proficiency: 'Fluent' },
      { id: 'cr-lg-2', language: 'Hindi', proficiency: 'Native' },
    ],
  }),

  finance: makeSample({
    contact: {
      fullName: 'Siddharth Menon',
      headline: 'Financial Analyst & Senior Accountant',
      email: 'siddharth.sample@example.com',
      phone: '+91 98401 77889',
      location: 'Chennai, India',
      linkedin: 'linkedin.com/in/siddharth-sample',
      github: '',
      website: '',
    },
    summary:
      'Analytical Financial Analyst with 5+ years of experience in FP&A, statutory audit, GST/TDS compliance, and variance modeling. Automated monthly MIS packs, cutting close cycle duration from 10 days to 5 days.',
    experience: [
      {
        id: 'fn-exp-1',
        role: 'Financial Analyst',
        company: 'Crestline Capital Advisory',
        location: 'Chennai, India',
        startDate: 'May 2022',
        endDate: 'Present',
        current: true,
        bullets: [
          'Built 3-statement financial models and rolling cash-flow forecasts for portfolios worth ₹85 Cr.',
          'Prepared monthly MIS dashboards highlighting revenue variance and margin drivers for leadership.',
          'Ensured 100% timely compliance across GST returns, TDS filings, and statutory audits.',
        ],
      },
    ],
    education: [
      {
        id: 'fn-edu-1',
        degree: 'Chartered Accountant (CA) / B.Com (Hons)',
        institution: 'ICAI / Loyola College',
        location: 'Chennai, India',
        startDate: '2016',
        endDate: '2021',
        grade: 'First Class',
        highlights: [],
      },
    ],
    skills: [
      {
        id: 'fn-sk-1',
        category: 'Finance & Compliance',
        items: ['Financial Modeling', 'FP&A', 'Variance Analysis', 'Statutory Audit', 'GST & TDS', 'Reconciliation'],
      },
      {
        id: 'fn-sk-2',
        category: 'Software & Tools',
        items: ['Advanced Excel', 'Tally Prime', 'SAP FICO', 'Power BI', 'SQL', 'QuickBooks'],
      },
    ],
    projects: [],
    certifications: [
      {
        id: 'fn-ce-1',
        name: 'Financial Modeling & Valuation Analyst (FMVA)',
        issuer: 'Corporate Finance Institute',
        date: '2023',
        credentialId: '',
      },
    ],
    languages: [
      { id: 'fn-lg-1', language: 'English', proficiency: 'Fluent' },
      { id: 'fn-lg-2', language: 'Malayalam', proficiency: 'Native' },
    ],
  }),

  'sales-marketing': makeSample({
    contact: {
      fullName: 'Priya Nair',
      headline: 'Digital Marketing & Growth Specialist',
      email: 'priya.sample@example.com',
      phone: '+91 98111 66778',
      location: 'Delhi, India',
      linkedin: 'linkedin.com/in/priya-sample',
      github: '',
      website: '',
    },
    summary:
      'Results-driven Digital Marketing & Sales Specialist with 4+ years of experience scaling organic search, paid acquisition, and B2B lead pipelines. Generated 3,200+ qualified leads and improved ROAS by 42%.',
    experience: [
      {
        id: 'sm-exp-1',
        role: 'Digital Marketing Manager',
        company: 'GrowthWave Commerce',
        location: 'Delhi, India',
        startDate: 'Jan 2023',
        endDate: 'Present',
        current: true,
        bullets: [
          'Managed ₹40L/year Google Ads and Meta Ads budgets, raising ROAS from 2.8x to 4.0x.',
          'Grew organic blog traffic by 160% YoY through technical SEO and keyword clustering.',
          'Partnered with sales team inside HubSpot CRM to shorten lead-to-close cycle by 22%.',
        ],
      },
    ],
    education: [
      {
        id: 'sm-edu-1',
        degree: 'BBA in Marketing & Communications',
        institution: 'Delhi University',
        location: 'Delhi, India',
        startDate: '2018',
        endDate: '2021',
        grade: '8.3 / 10 CGPA',
        highlights: [],
      },
    ],
    skills: [
      {
        id: 'sm-sk-1',
        category: 'Marketing & Sales',
        items: ['SEO', 'Google Ads', 'Meta Ads', 'Lead Generation', 'B2B Sales', 'Content Strategy'],
      },
      {
        id: 'sm-sk-2',
        category: 'Analytics & CRM',
        items: ['Google Analytics 4', 'HubSpot CRM', 'Salesforce', 'SEMrush', 'Mailchimp'],
      },
    ],
    projects: [],
    certifications: [
      {
        id: 'sm-ce-1',
        name: 'Google Ads Search Certification',
        issuer: 'Google',
        date: '2024',
        credentialId: '',
      },
    ],
    languages: [
      { id: 'sm-lg-1', language: 'English', proficiency: 'Fluent' },
      { id: 'sm-lg-2', language: 'Hindi', proficiency: 'Native' },
    ],
  }),

  'healthcare-education': makeSample({
    contact: {
      fullName: 'Dr. Kavita Rao',
      headline: 'Healthcare & Academic Specialist',
      email: 'kavita.sample@example.com',
      phone: '+91 98802 99001',
      location: 'Hyderabad, India',
      linkedin: 'linkedin.com/in/kavita-sample',
      github: '',
      website: '',
    },
    summary:
      'Compassionate Healthcare & Education professional with 6+ years of experience in patient care coordination, clinical documentation, and structured training delivery. Maintained 98% compliance across quality audits and student/patient feedback.',
    experience: [
      {
        id: 'he-exp-1',
        role: 'Senior Clinical Coordinator / Educator',
        company: 'CareWell Medical Institute',
        location: 'Hyderabad, India',
        startDate: 'Jun 2021',
        endDate: 'Present',
        current: true,
        bullets: [
          'Managed patient education programs and care plans serving 120+ outpatients weekly.',
          'Designed curriculum workshops and trained 45+ nursing and pharmacy interns each year.',
          'Maintained 99% accuracy in EMR documentation, medication safety logs, and accreditation records.',
        ],
      },
    ],
    education: [
      {
        id: 'he-edu-1',
        degree: 'M.Pharm / Master of Education',
        institution: 'Osmania University',
        location: 'Hyderabad, India',
        startDate: '2016',
        endDate: '2018',
        grade: 'Distinction',
        highlights: [],
      },
    ],
    skills: [
      {
        id: 'he-sk-1',
        category: 'Clinical & Academic',
        items: ['Patient Care', 'Clinical Documentation', 'Curriculum Design', 'Training Delivery', 'Quality Compliance'],
      },
      {
        id: 'he-sk-2',
        category: 'Tools',
        items: ['EMR Systems', 'MS Office', 'Google Classroom', 'Data Reporting'],
      },
    ],
    projects: [],
    certifications: [
      {
        id: 'he-ce-1',
        name: 'Basic Life Support (BLS) Certified',
        issuer: 'American Heart Association',
        date: '2024',
        credentialId: '',
      },
    ],
    languages: [
      { id: 'he-lg-1', language: 'English', proficiency: 'Fluent' },
      { id: 'he-lg-2', language: 'Telugu', proficiency: 'Native' },
    ],
  }),

  'special-purpose': makeSample({
    contact: {
      fullName: 'Rohan Mehta',
      headline: 'Independent Consultant & Remote Project Lead',
      email: 'rohan.sample@example.com',
      phone: '+91 98222 88990',
      location: 'Remote (India / Global)',
      linkedin: 'linkedin.com/in/rohan-sample',
      github: '',
      website: 'rohan-portfolio.example.com',
    },
    summary:
      'Adaptable Remote Consultant with 5+ years delivering cross-timezone projects for international startups and SMBs. Known for clear async communication, rapid onboarding, and turning ambiguous client goals into structured deliverables.',
    experience: [
      {
        id: 'sp-exp-1',
        role: 'Freelance Operations & Project Consultant',
        company: 'Independent (Global Clients)',
        location: 'Remote',
        startDate: 'Jan 2022',
        endDate: 'Present',
        current: true,
        bullets: [
          'Delivered 14+ remote client engagements across process mapping, documentation, and launch coordination.',
          'Maintained 5-star client feedback across US, UK, and APAC timezones using async reporting.',
          'Built repeatable onboarding playbooks that cut new client ramp-up time by 40%.',
        ],
      },
    ],
    education: [
      {
        id: 'sp-edu-1',
        degree: 'Bachelor of Management Studies',
        institution: 'Mumbai University',
        location: 'Mumbai, India',
        startDate: '2016',
        endDate: '2019',
        grade: '8.2 / 10 CGPA',
        highlights: [],
      },
    ],
    skills: [
      {
        id: 'sp-sk-1',
        category: 'Transferable Skills',
        items: ['Project Coordination', 'Async Communication', 'Client Management', 'Process Mapping', 'Problem Solving'],
      },
      {
        id: 'sp-sk-2',
        category: 'Remote Tools',
        items: ['Notion', 'Slack', 'Trello', 'Asana', 'Google Workspace', 'Zoom'],
      },
    ],
    projects: [],
    certifications: [
      {
        id: 'sp-ce-1',
        name: 'Google Project Management Certificate',
        issuer: 'Google',
        date: '2023',
        credentialId: '',
      },
    ],
    languages: [
      { id: 'sp-lg-1', language: 'English', proficiency: 'Fluent' },
      { id: 'sp-lg-2', language: 'Hindi', proficiency: 'Native' },
    ],
  }),
};

interface RoleOverride {
  fullName: string;
  headline: string;
  summary: string;
  skills: string[];
  role: string;
  company: string;
  degree?: string;
}

const TEMPLATE_ROLE_OVERRIDES: Record<string, RoleOverride> = {
  '21-developer': {
    fullName: 'Aarav Sharma',
    headline: 'Full-Stack Software Developer',
    summary: 'Full-stack software developer with 3+ years of experience building scalable React, Node.js, and SQL applications. Reduced checkout API latency by 38% and maintained automated CI/CD releases.',
    skills: ['TypeScript', 'JavaScript', 'React', 'Node.js', 'SQL', 'PostgreSQL', 'Docker', 'Git'],
    role: 'Software Developer',
    company: 'FinStack Technologies',
  },
  '22-qa-engineer': {
    fullName: 'Pooja Kulkarni',
    headline: 'QA Engineer (Manual & Automation)',
    summary: 'Detail-oriented QA Engineer with 3+ years of experience in functional, regression, and API testing. Automated 120+ end-to-end test cases and cut post-release defects by 35%.',
    skills: ['Manual Testing', 'Automation Testing', 'Playwright', 'Selenium', 'Postman', 'API Testing', 'SQL', 'JIRA'],
    role: 'QA Engineer',
    company: 'QualiSoft Systems',
  },
  '23-data-analyst': {
    fullName: 'Karthik Reddy',
    headline: 'Data Analyst',
    summary: 'Analytical Data Analyst with 3+ years of experience transforming raw business datasets into executive dashboards and actionable insights using SQL, Python, and Power BI.',
    skills: ['SQL', 'Python', 'Power BI', 'Tableau', 'MS Excel', 'Data Cleaning', 'Statistical Analysis', 'DAX'],
    role: 'Data Analyst',
    company: 'InsightPulse Analytics',
  },
  '24-cybersecurity': {
    fullName: 'Arjun Nair',
    headline: 'Cybersecurity Analyst',
    summary: 'Security-focused analyst with 4+ years of experience in vulnerability assessment, SIEM monitoring, and incident response. Reduced mean time to detect threats by 42%.',
    skills: ['SIEM', 'Vulnerability Assessment', 'OWASP Top 10', 'Network Security', 'Burp Suite', 'IAM', 'ISO 27001', 'Linux'],
    role: 'Cybersecurity Analyst',
    company: 'ShieldGrid Security',
  },
  '25-it-support': {
    fullName: 'Deepak Yadav',
    headline: 'IT Support Specialist',
    summary: 'Customer-first IT Support Specialist with 3+ years resolving hardware, software, Active Directory, and network tickets with 97% SLA compliance and 95% CSAT.',
    skills: ['Active Directory', 'Windows & macOS', 'Troubleshooting', 'Ticketing (ServiceNow)', 'TCP/IP', 'Office 365', 'Remote Support'],
    role: 'IT Support Engineer',
    company: 'NetCare Solutions',
  },
  '26-graphic-designer': {
    fullName: 'Ritika Sen',
    headline: 'Graphic Designer',
    summary: 'Creative Graphic Designer with 4+ years of experience delivering brand identities, marketing creatives, print collateral, and social media campaigns for consumer brands.',
    skills: ['Adobe Photoshop', 'Illustrator', 'InDesign', 'Brand Identity', 'Typography', 'Print Design', 'Canva'],
    role: 'Graphic Designer',
    company: 'ColorCraft Studio',
    degree: 'B.Des in Graphic Design',
  },
  '27-ui-ux-designer': {
    fullName: 'Meera Kapoor',
    headline: 'UI/UX Designer',
    summary: 'User-focused UI/UX Designer with 4+ years crafting design systems, wireframes, and interactive prototypes. Improved mobile checkout completion by 32% through usability testing.',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'Design Systems', 'User Research', 'Usability Testing', 'Accessibility'],
    role: 'UI/UX Designer',
    company: 'Studio PixelCraft',
    degree: 'B.Des in Interaction Design',
  },
  '28-content-writer': {
    fullName: 'Sneha Joshi',
    headline: 'Content Writer & Copywriter',
    summary: 'Versatile Content Writer with 3+ years producing SEO articles, landing-page copy, product documentation, and email campaigns that grew organic traffic by 145%.',
    skills: ['SEO Writing', 'Copywriting', 'Editing', 'Content Strategy', 'WordPress', 'Keyword Research', 'Storytelling'],
    role: 'Senior Content Writer',
    company: 'WordBridge Media',
    degree: 'B.A. in English Literature',
  },
  '29-video-editor': {
    fullName: 'Kabir Malhotra',
    headline: 'Video Editor & Motion Designer',
    summary: 'Detail-driven Video Editor with 4+ years producing high-retention YouTube videos, brand commercials, reels, and motion graphics delivered on tight turnaround schedules.',
    skills: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Color Grading', 'Sound Mixing', 'Motion Graphics', 'Storyboarding'],
    role: 'Video Editor',
    company: 'FrameWorks Digital',
    degree: 'B.Sc. in Multimedia & Animation',
  },
  '30-photographer': {
    fullName: 'Tanvi Deshpande',
    headline: 'Commercial & Editorial Photographer',
    summary: 'Photographer with 5+ years specializing in product, lifestyle, portrait, and event photography. Delivered 120+ commercial shoots with consistent color grading and lighting.',
    skills: ['Studio Lighting', 'Portrait & Product Photography', 'Lightroom', 'Photoshop', 'Color Correction', 'DSLR / Mirrorless'],
    role: 'Lead Photographer',
    company: 'LensCraft Collective',
    degree: 'Diploma in Professional Photography',
  },
  '31-banking': {
    fullName: 'Siddharth Menon',
    headline: 'Banking Operations & Relationship Manager',
    summary: 'Banking professional with 5+ years managing retail/corporate accounts, KYC/AML compliance, credit documentation, and customer retention across high-value portfolios.',
    skills: ['Retail Banking', 'KYC & AML Compliance', 'Credit Assessment', 'Relationship Management', 'Loan Processing', 'MS Excel'],
    role: 'Relationship Manager',
    company: 'Horizon Commercial Bank',
    degree: 'MBA in Banking & Finance',
  },
  '32-accountant': {
    fullName: 'Nitin Agarwal',
    headline: 'Senior Accountant',
    summary: 'Accurate Senior Accountant with 5+ years managing general ledger, accounts payable/receivable, GST/TDS filings, bank reconciliations, and monthly financial close.',
    skills: ['Tally Prime', 'GST & TDS', 'General Ledger', 'Bank Reconciliation', 'AP / AR', 'MS Excel', 'Zoho Books'],
    role: 'Senior Accountant',
    company: 'LedgerPro Associates',
    degree: 'B.Com (Hons) / CA Inter',
  },
  '33-financial-analyst': {
    fullName: 'Aisha Khan',
    headline: 'Financial Analyst (FP&A)',
    summary: 'Quantitative Financial Analyst with 4+ years building 3-statement models, rolling forecasts, variance analyses, and board-ready MIS packs for ₹85 Cr+ portfolios.',
    skills: ['Financial Modeling', 'FP&A', 'Variance Analysis', 'Valuation', 'Advanced Excel', 'Power BI', 'SQL'],
    role: 'Financial Analyst',
    company: 'Crestline Capital Advisory',
    degree: 'MBA in Finance',
  },
  '34-auditor': {
    fullName: 'Harshvardhan Jain',
    headline: 'Internal & Statutory Auditor',
    summary: 'Meticulous Auditor with 5+ years executing statutory audits, SOX/ICFR internal control testing, risk assessments, and compliance reporting with zero missed deadlines.',
    skills: ['Internal Audit', 'Statutory Audit', 'Risk Assessment', 'ICFR / SOX', 'IFRS', 'Compliance', 'Excel'],
    role: 'Audit Manager',
    company: 'TrustMark Audit LLP',
    degree: 'Chartered Accountant (CA)',
  },
  '35-business-analyst': {
    fullName: 'Divya Subramanian',
    headline: 'Business Analyst',
    summary: 'Structured Business Analyst with 4+ years translating stakeholder needs into BRDs, user stories, process maps, and SQL/BI dashboards that improve operational efficiency.',
    skills: ['Requirements Gathering', 'BRD / FRD', 'User Stories', 'SQL', 'Power BI', 'Process Mapping', 'Agile & JIRA'],
    role: 'Business Analyst',
    company: 'Stratos Consulting',
    degree: 'MBA in Business Analytics',
  },
  '36-sales-executive': {
    fullName: 'Rahul Bhatia',
    headline: 'B2B Sales Executive',
    summary: 'Target-exceeding B2B Sales Executive with 4+ years managing full-cycle prospecting, product demos, negotiation, and key-account expansion at 118% average quota attainment.',
    skills: ['B2B Sales', 'Lead Generation', 'Negotiation', 'Pipeline Management', 'Salesforce CRM', 'Account Management'],
    role: 'Sales Executive',
    company: 'PrimeReach Enterprise',
    degree: 'BBA in Sales & Marketing',
  },
  '37-digital-marketing': {
    fullName: 'Priya Nair',
    headline: 'Digital Marketing Specialist',
    summary: 'Performance-driven Digital Marketer with 4+ years scaling SEO, Google Ads, Meta Ads, and email automation. Generated 3,200+ qualified leads and raised ROAS by 42%.',
    skills: ['SEO', 'Google Ads', 'Meta Ads', 'Google Analytics 4', 'Content Strategy', 'HubSpot CRM', 'Email Marketing'],
    role: 'Digital Marketing Manager',
    company: 'GrowthWave Commerce',
    degree: 'BBA in Marketing',
  },
  '38-hr-professional': {
    fullName: 'Shruti Tiwari',
    headline: 'HR Business Partner & Generalist',
    summary: 'People-focused HR professional with 5+ years managing onboarding, employee relations, payroll coordination, performance reviews, and labor-law compliance for 300+ staff.',
    skills: ['Employee Relations', 'Onboarding', 'HR Operations', 'Performance Management', 'Payroll Coordination', 'HRIS'],
    role: 'HR Executive',
    company: 'PeopleFirst Corp',
    degree: 'MBA in Human Resources',
  },
  '39-recruiter': {
    fullName: 'Neha Chawla',
    headline: 'Talent Acquisition Specialist / Recruiter',
    summary: 'End-to-end Recruiter with 4+ years sourcing technical and business talent across LinkedIn, Naukri, and referrals. Closed 160+ roles while reducing time-to-hire by 28%.',
    skills: ['End-to-End Recruiting', 'Boolean Search', 'Sourcing', 'Interview Coordination', 'ATS Management', 'Offer Negotiation'],
    role: 'Technical Recruiter',
    company: 'TalentBridge Hiring',
    degree: 'MBA in HR',
  },
  '40-customer-support': {
    fullName: 'Aditi Sharma',
    headline: 'Customer Support Specialist',
    summary: 'Empathetic Customer Support Specialist with 3+ years resolving email, chat, and voice inquiries with a 96% CSAT score and 22% faster first-response time.',
    skills: ['Customer Service', 'Zendesk', 'Freshdesk', 'Conflict Resolution', 'CRM', 'Active Listening', 'Escalation Handling'],
    role: 'Customer Support Specialist',
    company: 'HelpDesk Pro',
    degree: 'B.A. in Communications',
  },
  '41-healthcare': {
    fullName: 'Dr. Kavita Rao',
    headline: 'Healthcare & Clinical Coordinator',
    summary: 'Dedicated Healthcare professional with 6+ years coordinating patient care plans, EMR documentation, quality audits, and cross-team hospital workflows.',
    skills: ['Patient Care', 'Clinical Documentation', 'EMR Systems', 'Care Coordination', 'HIPAA / Safety Compliance', 'BLS'],
    role: 'Clinical Coordinator',
    company: 'CareWell Medical Institute',
    degree: 'B.Sc. Nursing / Healthcare Management',
  },
  '42-teacher': {
    fullName: 'Sunita Kulkarni',
    headline: 'School Teacher & Curriculum Educator',
    summary: 'Passionate educator with 6+ years designing engaging lesson plans, mentoring 180+ students annually, and integrating digital assessments to boost exam performance by 18%.',
    skills: ['Lesson Planning', 'Classroom Management', 'Curriculum Design', 'Student Assessment', 'Google Classroom', 'Mentoring'],
    role: 'Senior Teacher',
    company: 'Greenfield Public School',
    degree: 'B.Ed / M.A. in Education',
  },
  '43-civil-engineer': {
    fullName: 'Suresh Patil',
    headline: 'Civil Engineer (Site & Structural)',
    summary: 'Civil Engineer with 5+ years supervising commercial and infrastructure builds, BOQ preparation, structural QA/QC, and AutoCAD site drawings on time and within budget.',
    skills: ['AutoCAD', 'Structural Analysis', 'Site Supervision', 'BOQ & Estimation', 'QA/QC', 'MS Project', 'Safety Compliance'],
    role: 'Senior Civil Engineer',
    company: 'BuildRight Infrastructure',
    degree: 'B.Tech in Civil Engineering',
  },
  '44-mechanical-engineer': {
    fullName: 'Manish Verma',
    headline: 'Mechanical Engineer (Design & Manufacturing)',
    summary: 'Mechanical Engineer with 4+ years in CAD modeling, GD&T, preventive maintenance, and lean manufacturing improvements that reduced assembly downtime by 21%.',
    skills: ['SolidWorks', 'AutoCAD', 'GD&T', 'Lean Manufacturing', 'Quality Control', 'CNC Processes', 'Root Cause Analysis'],
    role: 'Mechanical Engineer',
    company: 'PrecisionTech Industries',
    degree: 'B.Tech in Mechanical Engineering',
  },
  '45-pharmacist': {
    fullName: 'Dr. Ramesh Iyer',
    headline: 'Registered Clinical Pharmacist',
    summary: 'Licensed Pharmacist with 5+ years dispensing prescriptions accurately, counseling patients on drug safety, managing inventory compliance, and supporting clinical audits.',
    skills: ['Dispensing & Verification', 'Medication Safety', 'Patient Counseling', 'Inventory Control', 'GMP / Regulatory Compliance'],
    role: 'Senior Pharmacist',
    company: 'MediTrust Pharmacy',
    degree: 'B.Pharm / M.Pharm',
  },
};

export function getSampleResumeForTemplate(tpl: TemplateConfig): ResumeData {
  const base = SAMPLE_RESUMES_BY_CATEGORY[tpl.category] ?? SAMPLE_RESUMES_BY_CATEGORY.classic;
  const override = TEMPLATE_ROLE_OVERRIDES[tpl.id];

  if (!override) {
    return {
      ...base,
      updatedAt: new Date().toISOString(),
      sectionOrder: tpl.defaultSectionOrder.map((id) => ({ id, visible: true })),
      settings: {
        ...base.settings,
        templateId: tpl.id,
        accentColor: tpl.defaultAccent,
        fontId: tpl.defaultFont,
      },
    };
  }

  return {
    ...base,
    updatedAt: new Date().toISOString(),
    contact: {
      ...base.contact,
      fullName: override.fullName,
      headline: override.headline,
      email: `${override.fullName.toLowerCase().replace(/[^a-z]+/g, '.')}@example.com`,
    },
    summary: override.summary,
    skills: [
      {
        id: `${tpl.id}-sk-1`,
        category: `${tpl.subCategory} Skills`,
        items: override.skills,
      },
    ],
    experience: base.experience.map((exp, idx) =>
      idx === 0 ? { ...exp, role: override.role, company: override.company } : exp
    ),
    education:
      override.degree && base.education.length > 0
        ? [{ ...base.education[0], degree: override.degree }, ...base.education.slice(1)]
        : base.education,
    sectionOrder: tpl.defaultSectionOrder.map((id) => ({ id, visible: true })),
    settings: {
      ...base.settings,
      templateId: tpl.id,
      accentColor: tpl.defaultAccent,
      fontId: tpl.defaultFont,
    },
  };
}
