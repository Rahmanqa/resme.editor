import type { AiActionMode, AiSummaryRequest, AiSummaryResponse } from '../types/ai';
import type { ResumeData } from '../types/resume';

export const AI_CONSENT_KEY = 'resme_ai_consent_v1';

export function hasAiConsent(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(AI_CONSENT_KEY) === 'granted';
  } catch {
    return false;
  }
}

export function grantAiConsent(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AI_CONSENT_KEY, 'granted');
  } catch {
    // ignore storage errors
  }
}

/**
 * Strips all PII (fullName, email, phone, location, linkedin, github, website)
 * before any payload leaves the browser.
 */
export function buildSanitizedAiPayload(
  data: ResumeData,
  mode: AiActionMode,
  jobDescription?: string,
  userAnswers?: Record<string, string>
): AiSummaryRequest {
  return {
    mode,
    headline: data.contact.headline.trim(),
    currentSummary: data.summary.trim(),
    experience: data.experience.map((exp) => ({
      role: exp.role.trim(),
      startDate: exp.startDate.trim(),
      endDate: exp.endDate.trim(),
      current: exp.current,
      bullets: exp.bullets.map((b) => b.trim()).filter(Boolean),
    })),
    education: data.education.map((edu) => ({
      degree: edu.degree.trim(),
      highlights: edu.highlights.map((h) => h.trim()).filter(Boolean),
    })),
    skills: data.skills.flatMap((g) => g.items).map((s) => s.trim()).filter(Boolean),
    projects: data.projects.map((p) => ({
      name: p.name.trim(),
      techStack: p.techStack.trim(),
      bullets: p.bullets.map((b) => b.trim()).filter(Boolean),
    })),
    jobDescription: jobDescription?.trim().slice(0, 3000) || undefined,
    userAnswers,
  };
}

const KNOWN_TECH_AND_ROLE_SKILLS = [
  'TypeScript', 'JavaScript', 'React', 'Next.js', 'Node.js', 'Python', 'Java', 'SQL',
  'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Docker', 'Kubernetes', 'AWS', 'Git',
  'REST APIs', 'GraphQL', 'CI/CD', 'Playwright', 'Selenium', 'Cypress', 'Vitest',
  'Jest', 'JIRA', 'Postman', 'Test Planning', 'Regression Testing', 'API Testing',
  'Excel', 'Power BI', 'Tableau', 'SQL Queries', 'Requirements Gathering', 'User Stories',
  'Agile', 'Scrum', 'Figma', 'HTML', 'CSS', 'Tailwind CSS', 'Cloudflare Workers',
];

function extractFactBasedSkills(req: AiSummaryRequest): {
  supported: string[];
  jdOnly: string[];
} {
  const resumeCorpus = [
    req.headline,
    req.currentSummary,
    ...req.experience.flatMap((e) => [e.role, ...e.bullets]),
    ...req.projects.flatMap((p) => [p.name, p.techStack, ...p.bullets]),
  ]
    .join(' ')
    .toLowerCase();

  const existing = new Set(req.skills.map((s) => s.toLowerCase()));
  const jdCorpus = (req.jobDescription || '').toLowerCase();

  const supported: string[] = [];
  const jdOnly: string[] = [];

  for (const skill of KNOWN_TECH_AND_ROLE_SKILLS) {
    const lower = skill.toLowerCase();
    if (existing.has(lower)) continue;
    if (resumeCorpus.includes(lower)) {
      supported.push(skill);
    } else if (jdCorpus && jdCorpus.includes(lower)) {
      jdOnly.push(skill);
    }
  }

  return { supported, jdOnly };
}

function buildLocalFallbackResponse(req: AiSummaryRequest): AiSummaryResponse {
  const { supported, jdOnly } = extractFactBasedSkills(req);

  if (req.mode === 'suggest-skills') {
    return {
      summary: req.currentSummary,
      changes: supported.length
        ? [`Found ${supported.length} skills mentioned in your experience/projects not yet in your Skills list.`]
        : ['No additional missing skills detected from your current bullets.'],
      questions: [],
      unsupported_keywords: jdOnly,
      suggested_skills: supported,
      source: 'local-fallback',
    };
  }

  const questions: string[] = [];
  if (!req.headline) questions.push('What target job role are you applying for?');
  if (req.experience.length === 0 && req.projects.length === 0) {
    questions.push('Can you add at least one internship, job, or project?');
  }
  const hasNumbers = [...req.experience.flatMap((e) => e.bullets), req.currentSummary].some((t) =>
    /\d+%|\d+\+/.test(t)
  );
  if (!hasNumbers && questions.length < 3) {
    questions.push('Do you have 1 measurable result (e.g., %, time saved, or users served)?');
  }

  const role = req.headline || req.experience[0]?.role || req.education[0]?.degree || 'Professional';
  const topSkills = req.skills.slice(0, 5).join(', ');
  const firstBullet = req.experience[0]?.bullets[0] || req.projects[0]?.bullets[0] || '';

  let draft = req.currentSummary;
  const changes: string[] = [];

  if (req.mode === 'fix-grammar' && draft) {
    draft = draft
      .replace(/\bI\s+am\b/gi, '')
      .replace(/\bI\s+/gi, '')
      .replace(/\b(hardworking|passionate|go-getter)\b/gi, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
    changes.push('Removed first-person pronouns and filler words.');
  } else {
    const parts: string[] = [];
    parts.push(
      topSkills
        ? `${role} skilled in ${topSkills}.`
        : `${role} with hands-on project and delivery experience.`
    );
    if (firstBullet) {
      parts.push(firstBullet.endsWith('.') ? firstBullet : `${firstBullet}.`);
    }
    if (req.userAnswers && Object.values(req.userAnswers).some((v) => v.trim())) {
      parts.push(
        Object.values(req.userAnswers)
          .map((v) => v.trim())
          .filter(Boolean)
          .join(' ')
      );
    }
    draft = parts.join(' ').replace(/\s{2,}/g, ' ').trim();
    changes.push('Drafted concise summary strictly from your entered role, skills, and bullets.');
  }

  return {
    summary: draft,
    changes,
    questions: questions.slice(0, 3),
    unsupported_keywords: jdOnly,
    suggested_skills: supported,
    source: 'local-fallback',
  };
}

export async function requestAiSuggestion(
  data: ResumeData,
  mode: AiActionMode,
  jobDescription?: string,
  userAnswers?: Record<string, string>
): Promise<AiSummaryResponse> {
  const payload = buildSanitizedAiPayload(data, mode, jobDescription, userAnswers);
  const workerUrl = import.meta.env.PUBLIC_AI_WORKER_URL as string | undefined;

  if (!workerUrl) {
    return buildLocalFallbackResponse(payload);
  }

  const res = await fetch(workerUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errBody = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(errBody.error || `AI request failed (${res.status})`);
  }

  return (await res.json()) as AiSummaryResponse;
}
