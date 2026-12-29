import type { AtsCheckItem, AtsReport } from '../types/ats';
import type { ResumeData } from '../types/resume';

export const ATS_DISCLAIMER =
  'This score is a rule-based ATS Readiness Estimate, not a guarantee that your resume will pass every Applicant Tracking System.';

const WEAK_VERBS = [
  'worked on',
  'helped with',
  'responsible for',
  'assisted in',
  'assisted with',
  'handled',
  'tasked with',
  'involved in',
  'duties included',
];

const STOPWORDS = new Set([
  'with', 'that', 'this', 'from', 'your', 'have', 'will', 'work', 'team', 'role',
  'experience', 'years', 'year', 'using', 'skills', 'ability', 'strong', 'good',
  'looking', 'join', 'must', 'should', 'nice', 'plus', 'about', 'their', 'they',
  'them', 'what', 'when', 'where', 'which', 'while', 'were', 'been', 'being',
  'into', 'over', 'such', 'more', 'most', 'some', 'than', 'then', 'also', 'well',
  'including', 'across', 'within', 'between', 'through', 'during', 'before',
  'after', 'above', 'below', 'under', 'build', 'building', 'develop', 'developing',
  'required', 'preferred', 'responsibilities', 'requirements', 'qualifications',
  'company', 'candidate', 'position', 'apply', 'remote', 'hybrid', 'onsite',
]);

function extractJdKeywords(jd: string): string[] {
  const tokens = jd
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s/-]/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^[./-]+|[./-]+$/g, ''))
    .filter((t) => t.length >= 3 && !STOPWORDS.has(t) && !/^\d+$/.test(t));

  const counts = new Map<string, number>();
  for (const t of tokens) {
    counts.set(t, (counts.get(t) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([word]) => word);
}

function resumeDataToPlainText(data: ResumeData): string {
  const parts: string[] = [
    data.contact.fullName,
    data.contact.headline,
    data.contact.email,
    data.contact.phone,
    data.contact.location,
    data.contact.linkedin,
    data.contact.github,
    data.summary,
    ...data.experience.flatMap((e) => [e.role, e.company, ...e.bullets]),
    ...data.education.flatMap((e) => [e.degree, e.institution, e.grade, ...e.highlights]),
    ...data.skills.flatMap((g) => [g.category, ...g.items]),
    ...data.projects.flatMap((p) => [p.name, p.techStack, ...p.bullets]),
    ...data.certifications.map((c) => `${c.name} ${c.issuer}`),
    ...data.languages.map((l) => l.language),
  ];
  return parts.filter(Boolean).join('\n');
}

function evaluateCore(
  fullText: string,
  bullets: string[],
  contactSignals: { hasEmail: boolean; hasPhone: boolean; hasLink: boolean },
  sectionSignals: {
    hasSummary: boolean;
    hasExperienceOrProjects: boolean;
    hasEducation: boolean;
    hasSkills: boolean;
  },
  jobDescription?: string
): AtsReport {
  const checks: AtsCheckItem[] = [];
  let score = 100;
  const lowerText = fullText.toLowerCase();
  const words = fullText.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // 1. Contact details
  if (!contactSignals.hasEmail || !contactSignals.hasPhone) {
    score -= 15;
    checks.push({
      id: 'contact-missing',
      category: 'contact',
      severity: 'critical',
      title: 'Missing email or phone number',
      detail: 'Recruiters and ATS parsers require both an email address and a phone number in the body.',
      fix: 'Add a valid email address and phone number in the Contact section.',
    });
  } else if (!contactSignals.hasLink) {
    score -= 4;
    checks.push({
      id: 'contact-link',
      category: 'contact',
      severity: 'warning',
      title: 'No LinkedIn or portfolio link',
      detail: 'Adding a LinkedIn or GitHub/portfolio URL helps recruiters verify your work quickly.',
      fix: 'Add your LinkedIn or GitHub profile URL in the Contact section.',
    });
  } else {
    checks.push({
      id: 'contact-pass',
      category: 'contact',
      severity: 'pass',
      title: 'Contact details complete',
      detail: 'Email, phone, and professional profile link are present.',
      fix: 'Keep contact details in the main body, never inside a PDF header or footer.',
    });
  }

  // 2. Core sections
  const missingSections: string[] = [];
  if (!sectionSignals.hasSummary) missingSections.push('Summary');
  if (!sectionSignals.hasExperienceOrProjects) missingSections.push('Experience or Projects');
  if (!sectionSignals.hasEducation) missingSections.push('Education');
  if (!sectionSignals.hasSkills) missingSections.push('Skills');

  if (missingSections.length > 0) {
    score -= Math.min(25, missingSections.length * 8);
    checks.push({
      id: 'sections-missing',
      category: 'sections',
      severity: 'critical',
      title: `Missing core section(s): ${missingSections.join(', ')}`,
      detail: 'ATS systems look for standard headings to classify your background.',
      fix: `Add content to: ${missingSections.join(', ')}.`,
    });
  } else {
    checks.push({
      id: 'sections-pass',
      category: 'sections',
      severity: 'pass',
      title: 'All core ATS sections present',
      detail: 'Summary, Experience/Projects, Education, and Skills are all included.',
      fix: 'Keep standard section headings (Summary, Experience, Education, Skills).',
    });
  }

  // 3. Weak action verbs
  const foundWeak = WEAK_VERBS.filter((v) => lowerText.includes(v));
  if (foundWeak.length > 0) {
    score -= Math.min(12, foundWeak.length * 4);
    checks.push({
      id: 'verbs-weak',
      category: 'verbs',
      severity: 'warning',
      title: `Weak or passive phrasing detected (${foundWeak.slice(0, 3).join(', ')})`,
      detail: 'Passive phrases describe duties instead of ownership and impact.',
      fix: 'Replace with strong action verbs like Built, Automated, Reduced, Led, Delivered, or Designed.',
    });
  } else {
    checks.push({
      id: 'verbs-pass',
      category: 'verbs',
      severity: 'pass',
      title: 'Strong action phrasing',
      detail: 'No common passive phrases ("responsible for", "worked on") detected.',
      fix: 'Continue starting each bullet with a specific action verb.',
    });
  }

  // 4. Measurable results
  const nonEmptyBullets = bullets.map((b) => b.trim()).filter(Boolean);
  const bulletsWithMetrics = nonEmptyBullets.filter((b) =>
    /(\d+%|\d+\+|₹|\$|\b\d{2,}\b|\b\d+x\b|\bms\b|\bhours?\b|\bdays?\b)/i.test(b)
  );
  if (nonEmptyBullets.length > 0 && bulletsWithMetrics.length < Math.ceil(nonEmptyBullets.length / 2)) {
    score -= 12;
    checks.push({
      id: 'impact-metrics',
      category: 'impact',
      severity: 'warning',
      title: `Only ${bulletsWithMetrics.length} of ${nonEmptyBullets.length} bullets include measurable results`,
      detail: 'Quantified outcomes (%, time saved, revenue, scale) stand out to both ATS ranking and hiring managers.',
      fix: 'Add numbers to your bullets—e.g. "Reduced load time by 35%" or "Automated 40+ test cases".',
    });
  } else if (nonEmptyBullets.length > 0) {
    checks.push({
      id: 'impact-pass',
      category: 'impact',
      severity: 'pass',
      title: 'Good use of measurable results',
      detail: `${bulletsWithMetrics.length} of ${nonEmptyBullets.length} bullets contain concrete numbers or metrics.`,
      fix: 'Keep quantifying impact wherever truthful and possible.',
    });
  }

  // 5. Length check
  if (wordCount < 150) {
    score -= 15;
    checks.push({
      id: 'length-short',
      category: 'length',
      severity: 'warning',
      title: `Resume is quite short (${wordCount} words)`,
      detail: 'Very short resumes often lack enough context and keywords for ATS matching.',
      fix: 'Aim for 300–650 words for a 1-page resume by adding 2–4 impact bullets per role or project.',
    });
  } else if (wordCount > 1100) {
    score -= 8;
    checks.push({
      id: 'length-long',
      category: 'length',
      severity: 'warning',
      title: `Resume may be too long (${wordCount} words)`,
      detail: 'Overly long resumes can spill onto 3+ pages and dilute key achievements.',
      fix: 'Trim older or repetitive bullets to stay within 1–2 crisp pages (350–850 words).',
    });
  } else {
    checks.push({
      id: 'length-pass',
      category: 'length',
      severity: 'pass',
      title: `Good resume length (${wordCount} words)`,
      detail: 'Fits comfortably within the ideal 1–2 page ATS range.',
      fix: 'Maintain concise 1–2 line bullets.',
    });
  }

  // 6. Keyword match with Job Description
  let keywordAnalysis: AtsReport['keywordAnalysis'];
  if (jobDescription && jobDescription.trim().length > 20) {
    const jdKeywords = extractJdKeywords(jobDescription);
    const matched = jdKeywords.filter((kw) => lowerText.includes(kw));
    const missing = jdKeywords.filter((kw) => !lowerText.includes(kw));
    const matchRate = jdKeywords.length > 0 ? Math.round((matched.length / jdKeywords.length) * 100) : 100;

    keywordAnalysis = { matched, missing, matchRate };

    if (matchRate < 50) {
      score -= 15;
      checks.push({
        id: 'keywords-low',
        category: 'keywords',
        severity: 'critical',
        title: `Low Job Description keyword match (${matchRate}%)`,
        detail: `Matched ${matched.length} of ${jdKeywords.length} key terms from the job description.`,
        fix: `If you genuinely have experience with them, include: ${missing.slice(0, 6).join(', ')}.`,
      });
    } else if (matchRate < 75) {
      score -= 6;
      checks.push({
        id: 'keywords-medium',
        category: 'keywords',
        severity: 'warning',
        title: `Moderate Job Description keyword match (${matchRate}%)`,
        detail: `Matched ${matched.length} of ${jdKeywords.length} key terms.`,
        fix: `Consider adding truthful keywords you know: ${missing.slice(0, 5).join(', ')}.`,
      });
    } else {
      checks.push({
        id: 'keywords-pass',
        category: 'keywords',
        severity: 'pass',
        title: `Strong Job Description keyword match (${matchRate}%)`,
        detail: `Matched ${matched.length} of ${jdKeywords.length} key terms.`,
        fix: 'Keep keywords natural inside your Summary, Skills, and Experience bullets.',
      });
    }
  }

  return {
    estimatedScore: Math.max(0, Math.min(100, score)),
    disclaimer: ATS_DISCLAIMER,
    wordCount,
    checks,
    keywordAnalysis,
  };
}

export function analyzeResumeData(data: ResumeData, jobDescription?: string): AtsReport {
  const fullText = resumeDataToPlainText(data);
  const bullets = [
    ...data.experience.flatMap((e) => e.bullets),
    ...data.projects.flatMap((p) => p.bullets),
  ];

  return evaluateCore(
    fullText,
    bullets,
    {
      hasEmail: /@/.test(data.contact.email),
      hasPhone: data.contact.phone.trim().length >= 7,
      hasLink: Boolean(
        data.contact.linkedin.trim() || data.contact.github.trim() || data.contact.website.trim()
      ),
    },
    {
      hasSummary: data.summary.trim().length > 10,
      hasExperienceOrProjects: data.experience.length > 0 || data.projects.length > 0,
      hasEducation: data.education.length > 0,
      hasSkills: data.skills.some((g) => g.items.length > 0),
    },
    jobDescription
  );
}

export function analyzeResumeText(rawText: string, jobDescription?: string): AtsReport {
  const lower = rawText.toLowerCase();
  const lines = rawText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const bullets = lines.filter((l) => /^[•\-▪*]/.test(l) || l.length > 45);

  return evaluateCore(
    rawText,
    bullets,
    {
      hasEmail: /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(rawText),
      hasPhone: /(\+?\d[\d\s-]{7,}\d)/.test(rawText),
      hasLink: /(linkedin\.com|github\.com|https?:\/\/)/i.test(rawText),
    },
    {
      hasSummary: /\b(summary|objective|profile)\b/.test(lower),
      hasExperienceOrProjects: /\b(experience|employment|work history|projects)\b/.test(lower),
      hasEducation: /\b(education|university|college|b\.tech|bachelor|master|degree)\b/.test(lower),
      hasSkills: /\b(skills|technologies|tools)\b/.test(lower),
    },
    jobDescription
  );
}
