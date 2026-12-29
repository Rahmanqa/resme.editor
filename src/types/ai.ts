export type AiActionMode =
  | 'fix-grammar'
  | 'improve-summary'
  | 'write-from-details'
  | 'tailor-jd'
  | 'suggest-skills';

export interface AiSanitizedExperience {
  role: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export interface AiSanitizedEducation {
  degree: string;
  highlights: string[];
}

export interface AiSanitizedProject {
  name: string;
  techStack: string;
  bullets: string[];
}

export interface AiSummaryRequest {
  mode: AiActionMode;
  headline: string;
  currentSummary: string;
  experience: AiSanitizedExperience[];
  education: AiSanitizedEducation[];
  skills: string[];
  projects: AiSanitizedProject[];
  jobDescription?: string;
  userAnswers?: Record<string, string>;
  turnstileToken?: string;
}

export interface AiSummaryResponse {
  summary: string;
  changes: string[];
  questions: string[];
  unsupported_keywords: string[];
  suggested_skills?: string[];
  source?: 'worker-ai' | 'groq' | 'local-fallback';
}
