import type { ResumeData } from '../types/resume';
import { createSampleResume } from '../data/defaultResume';
import { getTemplateById } from '../data/templates';

export const STORAGE_KEY = 'resme_resume_v1';
export const THEME_STORAGE_KEY = 'resme_theme_v1';

export function loadResumeFromStorage(): ResumeData {
  if (typeof window === 'undefined') {
    return createSampleResume();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSampleResume();
    const parsed = JSON.parse(raw) as unknown;
    if (isValidResumeData(parsed)) {
      const validTpl = getTemplateById(parsed.settings.templateId);
      if (validTpl.id !== parsed.settings.templateId) {
        parsed.settings.templateId = validTpl.id;
      }
      return parsed;
    }
    return createSampleResume();
  } catch {
    return createSampleResume();
  }
}

export function saveResumeToStorage(data: ResumeData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore quota errors gracefully; editor continues working in memory
  }
}

export function isValidResumeData(value: unknown): value is ResumeData {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  if (v.schemaVersion !== 1) return false;
  if (!v.contact || typeof v.contact !== 'object') return false;
  if (!Array.isArray(v.experience) || !Array.isArray(v.education)) return false;
  if (!Array.isArray(v.skills) || !Array.isArray(v.projects)) return false;
  if (!Array.isArray(v.certifications) || !Array.isArray(v.languages)) return false;
  if (!Array.isArray(v.sectionOrder)) return false;
  if (!v.settings || typeof v.settings !== 'object') return false;
  return true;
}

export function exportResumeAsJson(data: ResumeData): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName = (data.contact.fullName || 'resume')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  a.href = url;
  a.download = `${safeName || 'resume'}-resme.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
