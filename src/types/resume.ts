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
  category: string;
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
