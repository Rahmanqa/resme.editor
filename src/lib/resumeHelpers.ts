import type { ContactInfo, ResumeData, SpacingDensity } from '../types/resume';
import type { ContactLayout } from '../types/template';

export const SPACING_MULTIPLIER: Record<SpacingDensity, number> = {
  compact: 0.82,
  standard: 1.0,
  relaxed: 1.2,
};

export function formatDateRange(start: string, end: string, current?: boolean): string {
  const s = start.trim();
  const e = current ? 'Present' : end.trim();
  if (s && e) return `${s} – ${e}`;
  return s || e || '';
}

export function getContactParts(contact: ContactInfo): string[] {
  const parts: string[] = [];
  if (contact.email.trim()) parts.push(contact.email.trim());
  if (contact.phone.trim()) parts.push(contact.phone.trim());
  if (contact.location.trim()) parts.push(contact.location.trim());
  if (contact.linkedin.trim()) parts.push(contact.linkedin.trim());
  if (contact.github.trim()) parts.push(contact.github.trim());
  if (contact.website.trim()) parts.push(contact.website.trim());
  return parts;
}

export function formatContactLines(
  contact: ContactInfo,
  layout: ContactLayout
): string[] {
  const parts = getContactParts(contact);
  if (parts.length === 0) return [];

  if (layout === 'inline-pipe') {
    return [parts.join(' | ')];
  }
  if (layout === 'inline-dot') {
    return [parts.join(' • ')];
  }
  if (layout === 'two-line') {
    const primary = [contact.email, contact.phone, contact.location]
      .map((s) => s.trim())
      .filter(Boolean);
    const links = [contact.linkedin, contact.github, contact.website]
      .map((s) => s.trim())
      .filter(Boolean);
    const lines: string[] = [];
    if (primary.length) lines.push(primary.join(' | '));
    if (links.length) lines.push(links.join(' | '));
    return lines;
  }
  // stacked-compact
  return parts;
}

export function hasSectionContent(data: ResumeData, sectionId: string): boolean {
  switch (sectionId) {
    case 'summary':
      return data.summary.trim().length > 0;
    case 'experience':
      return data.experience.length > 0;
    case 'education':
      return data.education.length > 0;
    case 'skills':
      return data.skills.some((g) => g.items.length > 0);
    case 'projects':
      return data.projects.length > 0;
    case 'certifications':
      return data.certifications.length > 0;
    case 'languages':
      return data.languages.length > 0;
    default:
      return false;
  }
}
