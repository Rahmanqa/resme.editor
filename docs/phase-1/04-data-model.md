# Resme Editor — TypeScript Data Model (Phase 1)

This data model is the single source of truth shared across:
- Editor state & `localStorage` persistence (`resme_resume_v1`)
- JSON Export / Import validation
- The unified Rendering Engine (HTML Preview, `@react-pdf/renderer`, and `docx`)
- AI Summary Agent (with PII stripped)
- Rule-based ATS Checker

## 1. Resume Data Model

```typescript
export type SectionId =
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'languages';

export type PageSize = 'A4' | 'LETTER';
export type PageTarget = 1 | 2;
export type SpacingDensity = 'compact' | 'standard' | 'relaxed';

export type FontId =
  | 'inter'
  | 'carlito'
  | 'liberation-serif'
  | 'ibm-plex-sans'
  | 'source-sans-3';

export interface ContactInfo {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  website: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  grade: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  category: string; // e.g., "Languages", "Frameworks", or "" for flat list
  items: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  techStack: string;
  link: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
}

export interface LanguageItem {
  id: string;
  language: string;
  proficiency: 'Native' | 'Fluent' | 'Professional' | 'Intermediate' | 'Basic';
}

export interface SectionConfig {
  id: SectionId;
  visible: boolean;
}

export interface ResumeSettings {
  templateId: string;
  accentColor: string;
  fontId: FontId;
  spacing: SpacingDensity;
  pageSize: PageSize;
  pageTarget: PageTarget;
}

export interface ResumeData {
  schemaVersion: 1;
  updatedAt: string;
  contact: ContactInfo;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
  sectionOrder: SectionConfig[];
  settings: ResumeSettings;
}
```

## 2. Template Configuration Model (1 Engine + 30 Configs)

```typescript
export type TemplateCategory =
  | 'classic'
  | 'modern'
  | 'minimal'
  | 'tech'
  | 'fresher-executive';

export type HeaderAlignment = 'left' | 'center';
export type ContactLayout = 'inline-pipe' | 'inline-dot' | 'two-line' | 'stacked-compact';
export type HeadingStyle = 'uppercase-underline' | 'uppercase-clean' | 'left-accent-bar' | 'bottom-accent-rule' | 'bold-caps-muted' | 'title-case-rule';
export type DatePlacement = 'right' | 'below-title' | 'inline-pipe';
export type SkillDisplay = 'comma-list' | 'grouped-lines' | 'bullet-inline';

export interface TemplateConfig {
  id: string;                 // e.g., "mumbai", "ivy-classic"
  name: string;               // e.g., "Mumbai", "Ivy Classic"
  category: TemplateCategory;
  description: string;
  recommendedFor: string[];
  defaultFont: FontId;
  defaultAccent: string;
  defaultSectionOrder: SectionId[];
  layout: {
    headerAlignment: HeaderAlignment;
    contactLayout: ContactLayout;
    headingStyle: HeadingStyle;
    datePlacement: DatePlacement;
    skillDisplay: SkillDisplay;
    nameSizePt: number;       // e.g., 18 - 22
    bodySizePt: number;       // e.g., 9.5 - 10.5
    headingSizePt: number;    // e.g., 10.5 - 12
    lineHeight: number;       // e.g., 1.3 - 1.45
    sectionGapPt: number;     // base gap before density multiplier
    marginPt: number;         // page margin in points (36 - 48)
    bulletChar: '•' | '-' | '▪';
    showTopAccentBorder?: boolean;
  };
}
```

## 3. AI Summary Agent Contract

```typescript
export type AiActionMode =
  | 'fix-grammar'
  | 'improve-summary'
  | 'write-from-details'
  | 'tailor-jd';

export interface AiSummaryRequest {
  mode: AiActionMode;
  // PII fields (fullName, email, phone, location, links) are NEVER included
  headline: string;
  currentSummary: string;
  experience: Array<{
    role: string;
    startDate: string;
    endDate: string;
    current: boolean;
    bullets: string[];
  }>;
  education: Array<{
    degree: string;
    highlights: string[];
  }>;
  skills: string[];
  projects: Array<{
    name: string;
    techStack: string;
    bullets: string[];
  }>;
  jobDescription?: string; // max 3000 chars
  userAnswers?: Record<string, string>; // answers to clarifying questions
  turnstileToken?: string;
}

export interface AiSummaryResponse {
  summary: string;
  changes: string[];
  questions: string[];              // max 3 short questions
  unsupported_keywords: string[];   // JD keywords not supported by user's facts
}
```

## 4. Rule-Based ATS Checker Model

```typescript
export type AtsSeverity = 'critical' | 'warning' | 'pass';

export interface AtsCheckItem {
  id: string;
  category: 'sections' | 'impact' | 'verbs' | 'length' | 'contact' | 'keywords';
  severity: AtsSeverity;
  title: string;
  detail: string;
  fix: string;
}

export interface AtsReport {
  estimatedScore: number; // 0 - 100
  disclaimer: string;     // Explicitly states this is an estimate
  checks: AtsCheckItem[];
  keywordAnalysis?: {
    matched: string[];
    missing: string[];
    matchRate: number;
  };
}
```
