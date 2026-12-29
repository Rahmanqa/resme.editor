import type {
  ColorGroup,
  ContactLayout,
  DatePlacement,
  ExperienceLevel,
  HeaderAlignment,
  HeadingStyle,
  SkillDisplay,
  TemplateCategory,
  TemplateConfig,
} from '../../types/template';
import type { FontId, SectionId } from '../../types/resume';
import catalogRaw from '../template-catalog.json';
import colorsRaw from '../pack-colors.json';

interface CatalogItem {
  id: string;
  name: string;
  family: string;
  category: string;
  colorway: string;
  format: string;
  isFree: boolean;
  file: string;
  thumbnail: string;
  note: string;
}

const FAMILY_TO_CATEGORY: Record<string, { id: TemplateCategory; label: string }> = {
  Classic: { id: 'classic', label: 'Classic' },
  Modern: { id: 'modern', label: 'Modern' },
  Fresher: { id: 'fresher', label: 'Fresher' },
  Executive: { id: 'executive', label: 'Executive' },
  Technical: { id: 'technical', label: 'Technical / IT' },
  Creative: { id: 'creative', label: 'Creative' },
  Finance: { id: 'finance', label: 'Banking & Finance' },
  Business: { id: 'sales-marketing', label: 'Sales & Marketing' },
  Specialist: { id: 'healthcare-education', label: 'Healthcare & Education' },
  'Special Purpose': { id: 'special-purpose', label: 'Special Purpose' },
};

export const TEMPLATE_CATEGORIES: Array<{ id: TemplateCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All (50)' },
  { id: 'classic', label: 'Classic (5)' },
  { id: 'modern', label: 'Modern (5)' },
  { id: 'fresher', label: 'Fresher (5)' },
  { id: 'executive', label: 'Executive (5)' },
  { id: 'technical', label: 'Technical / IT (5)' },
  { id: 'creative', label: 'Creative (5)' },
  { id: 'finance', label: 'Banking & Finance (5)' },
  { id: 'sales-marketing', label: 'Sales & Marketing (5)' },
  { id: 'healthcare-education', label: 'Healthcare & Education (5)' },
  { id: 'special-purpose', label: 'Special Purpose (5)' },
];

export const COLOR_FILTERS: Array<{ id: ColorGroup | 'all'; label: string }> = [
  { id: 'all', label: 'All Colors' },
  { id: 'black-grey', label: 'Black & Grey' },
  { id: 'blue-navy', label: 'Blue & Navy' },
  { id: 'green-teal', label: 'Green & Teal' },
  { id: 'purple-burgundy', label: 'Purple & Burgundy' },
  { id: 'warm-gold-orange', label: 'Gold, Orange & Beige' },
];

export const EXPERIENCE_FILTERS: Array<{ id: ExperienceLevel | 'all'; label: string }> = [
  { id: 'all', label: 'All Experience Levels' },
  { id: 'fresher', label: 'Fresher / Entry' },
  { id: 'mid-level', label: 'Mid-Level / Professional' },
  { id: 'senior-executive', label: 'Senior / Executive' },
];

function classifyColorGroup(colorway: string): ColorGroup {
  const c = colorway.toLowerCase();
  if (c.includes('purple') || c.includes('burgundy') || c.includes('lavender')) {
    return 'purple-burgundy';
  }
  if (c.includes('teal') || c.includes('green')) {
    return 'green-teal';
  }
  if (c.includes('gold') || c.includes('orange') || c.includes('coral') || c.includes('beige') || c.includes('brown')) {
    return 'warm-gold-orange';
  }
  if (c.includes('blue') || c.includes('navy') || c.includes('slate')) {
    return 'blue-navy';
  }
  return 'black-grey';
}

function classifyExperience(item: CatalogItem): ExperienceLevel {
  if (item.family === 'Fresher') return 'fresher';
  if (item.family === 'Executive') return 'senior-executive';
  if (item.family === 'Special Purpose') return 'all-levels';
  return 'mid-level';
}

const HEADING_STYLES: HeadingStyle[] = [
  'uppercase-underline',
  'left-accent-bar',
  'bottom-accent-rule',
  'title-case-rule',
  'bold-caps-muted',
  'uppercase-clean',
];

const CONTACT_LAYOUTS: ContactLayout[] = [
  'inline-pipe',
  'two-line',
  'inline-dot',
  'stacked-compact',
];

const DATE_PLACEMENTS: DatePlacement[] = ['right', 'inline-pipe', 'below-title'];
const SKILL_DISPLAYS: SkillDisplay[] = ['grouped-lines', 'comma-list'];
const FONTS_BY_FAMILY: Record<string, FontId[]> = {
  Classic: ['liberation-serif', 'carlito'],
  Modern: ['inter', 'ibm-plex-sans'],
  Fresher: ['carlito', 'inter', 'source-sans-3'],
  Executive: ['liberation-serif', 'source-sans-3'],
  Technical: ['ibm-plex-sans', 'inter'],
  Creative: ['source-sans-3', 'inter'],
  Finance: ['liberation-serif', 'carlito'],
  Business: ['inter', 'carlito'],
  Specialist: ['source-sans-3', 'liberation-serif'],
  'Special Purpose': ['inter', 'carlito'],
};

function sectionOrderForFamily(family: string, index: number): SectionId[] {
  if (family === 'Fresher') {
    return ['summary', 'education', 'projects', 'skills', 'experience', 'certifications', 'languages'];
  }
  if (family === 'Technical') {
    return ['summary', 'skills', 'experience', 'projects', 'education', 'certifications', 'languages'];
  }
  if (family === 'Executive' || family === 'Finance') {
    return ['summary', 'experience', 'certifications', 'education', 'skills', 'projects', 'languages'];
  }
  if (index % 3 === 1) {
    return ['summary', 'experience', 'projects', 'skills', 'education', 'certifications', 'languages'];
  }
  return ['summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages'];
}

const packColors = colorsRaw as Record<string, { accent: string; secondary: string }>;
const catalog = catalogRaw as CatalogItem[];

export const TEMPLATES: TemplateConfig[] = catalog.map((item, idx) => {
  const cat = FAMILY_TO_CATEGORY[item.family] ?? { id: 'classic' as TemplateCategory, label: 'Classic' };
  const palette = packColors[item.id] ?? { accent: '#1e3a5f', secondary: '#4b5563' };
  const familyFonts = FONTS_BY_FAMILY[item.family] ?? ['inter'];
  const headerAlignment: HeaderAlignment =
    item.family === 'Classic' || item.family === 'Executive' || idx % 4 === 0 ? 'center' : 'left';

  return {
    id: item.id,
    name: item.name,
    category: cat.id,
    categoryLabel: cat.label,
    subCategory: item.category,
    colorway: item.colorway,
    colorGroup: classifyColorGroup(item.colorway),
    experienceLevel: classifyExperience(item),
    isFree: item.isFree,
    description: `${cat.label} single-column ATS layout (${item.colorway}) designed for ${item.category} roles.`,
    recommendedFor: [item.category, cat.label],
    defaultFont: familyFonts[idx % familyFonts.length],
    defaultAccent: palette.accent,
    secondaryAccent: palette.secondary,
    defaultSectionOrder: sectionOrderForFamily(item.family, idx),
    layout: {
      headerAlignment,
      contactLayout: CONTACT_LAYOUTS[idx % CONTACT_LAYOUTS.length],
      headingStyle: HEADING_STYLES[idx % HEADING_STYLES.length],
      datePlacement: DATE_PLACEMENTS[idx % DATE_PLACEMENTS.length],
      skillDisplay: SKILL_DISPLAYS[idx % SKILL_DISPLAYS.length],
      nameSizePt: item.family === 'Executive' ? 21 : 20,
      bodySizePt: 10,
      headingSizePt: 11,
      lineHeight: idx % 2 === 0 ? 1.38 : 1.42,
      sectionGapPt: 11,
      marginPt: idx % 2 === 0 ? 40 : 38,
      bulletChar: idx % 3 === 0 ? '•' : idx % 3 === 1 ? '-' : '▪',
      showTopAccentBorder: item.family === 'Modern' || item.family === 'Creative' || idx % 5 === 0,
    },
  };
});

export function getTemplateById(id: string): TemplateConfig {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}
