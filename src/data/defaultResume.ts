import type { ResumeData, SectionId } from '../types/resume';

export const SECTION_LABELS: Record<SectionId, string> = {
  summary: 'Summary',
  experience: 'Experience',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
  certifications: 'Certifications',
  languages: 'Languages',
};

export function createSampleResume(): ResumeData {
  return {
    schemaVersion: 1,
    updatedAt: new Date().toISOString(),
    contact: {
      fullName: 'Aarav Sharma',
      headline: 'Software Engineer (Full-Stack)',
      email: 'aarav.sharma@example.com',
      phone: '+91 98765 43210',
      location: 'Bengaluru, India',
      linkedin: 'linkedin.com/in/aarav-sharma',
      github: 'github.com/aaravsharma',
      website: '',
    },
    summary:
      'Full-stack software engineer with 2+ years of experience building fast React and Node.js web applications. Reduced checkout page load time by 38% and automated API regression suites covering 140+ endpoints.',
    experience: [
      {
        id: 'exp-1',
        role: 'Software Engineer',
        company: 'FinStack Technologies',
        location: 'Bengaluru, India',
        startDate: 'Jul 2023',
        endDate: 'Present',
        current: true,
        bullets: [
          'Built responsive TypeScript and React dashboard features used by 45,000+ monthly active merchants.',
          'Cut API p95 response latency from 420ms to 165ms by adding Redis caching and SQL index tuning.',
          'Collaborated with QA and product teams to ship 18 production releases with zero P1 rollbacks.',
        ],
      },
      {
        id: 'exp-2',
        role: 'Software Engineering Intern',
        company: 'CloudKite Systems',
        location: 'Pune, India',
        startDate: 'Jan 2023',
        endDate: 'Jun 2023',
        current: false,
        bullets: [
          'Developed REST endpoints in Node.js and PostgreSQL for automated invoice PDF generation.',
          'Wrote 65 unit and integration tests using Vitest, raising module test coverage from 52% to 88%.',
        ],
      },
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'B.Tech in Computer Science & Engineering',
        institution: 'National Institute of Technology, Surathkal',
        location: 'Karnataka, India',
        startDate: 'Aug 2019',
        endDate: 'May 2023',
        grade: '8.7 / 10 CGPA',
        highlights: ['Relevant Coursework: Data Structures, DBMS, Operating Systems, Computer Networks'],
      },
    ],
    skills: [
      {
        id: 'skill-1',
        category: 'Languages & Frameworks',
        items: ['TypeScript', 'JavaScript', 'React', 'Node.js', 'SQL', 'Python'],
      },
      {
        id: 'skill-2',
        category: 'Tools & Cloud',
        items: ['PostgreSQL', 'Redis', 'Docker', 'Git', 'Cloudflare Workers', 'Vitest'],
      },
    ],
    projects: [
      {
        id: 'proj-1',
        name: 'QuickBill — GST Invoice Generator',
        techStack: 'React, TypeScript, IndexedDB',
        link: 'github.com/aaravsharma/quickbill',
        startDate: 'Oct 2024',
        endDate: 'Dec 2024',
        bullets: [
          'Created an offline-first GST invoice web app supporting INR formatting and instant PDF export.',
        ],
      },
    ],
    certifications: [
      {
        id: 'cert-1',
        name: 'AWS Certified Cloud Practitioner',
        issuer: 'Amazon Web Services',
        date: 'Aug 2024',
        credentialId: 'AWS-CCP-2024',
      },
    ],
    languages: [
      { id: 'lang-1', language: 'English', proficiency: 'Fluent' },
      { id: 'lang-2', language: 'Hindi', proficiency: 'Native' },
    ],
    sectionOrder: [
      { id: 'summary', visible: true },
      { id: 'experience', visible: true },
      { id: 'education', visible: true },
      { id: 'skills', visible: true },
      { id: 'projects', visible: true },
      { id: 'certifications', visible: true },
      { id: 'languages', visible: true },
    ],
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

export function createEmptyResume(): ResumeData {
  return {
    schemaVersion: 1,
    updatedAt: new Date().toISOString(),
    contact: {
      fullName: '',
      headline: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      github: '',
      website: '',
    },
    summary: '',
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    languages: [],
    sectionOrder: [
      { id: 'summary', visible: true },
      { id: 'experience', visible: true },
      { id: 'education', visible: true },
      { id: 'skills', visible: true },
      { id: 'projects', visible: true },
      { id: 'certifications', visible: true },
      { id: 'languages', visible: true },
    ],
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
