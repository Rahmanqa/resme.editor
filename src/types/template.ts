import type { FontId, SectionId } from './resume';

export type TemplateCategory =
  | 'classic'
  | 'modern'
  | 'fresher'
  | 'executive'
  | 'technical'
  | 'creative'
  | 'finance'
  | 'sales-marketing'
  | 'healthcare-education'
  | 'special-purpose';

export type ColorGroup =
  | 'black-grey'
  | 'blue-navy'
  | 'green-teal'
  | 'purple-burgundy'
  | 'warm-gold-orange';

export type ExperienceLevel =
  | 'fresher'
  | 'mid-level'
  | 'senior-executive'
  | 'all-levels';

export type HeaderAlignment = 'left' | 'center';
export type ContactLayout = 'inline-pipe' | 'inline-dot' | 'two-line' | 'stacked-compact';
export type HeadingStyle =
  | 'uppercase-underline'
  | 'uppercase-clean'
  | 'left-accent-bar'
  | 'bottom-accent-rule'
  | 'bold-caps-muted'
  | 'title-case-rule';
export type DatePlacement = 'right' | 'below-title' | 'inline-pipe';
export type SkillDisplay = 'comma-list' | 'grouped-lines' | 'bullet-inline';

export interface TemplateConfig {
  id: string;
  name: string;
  category: TemplateCategory;
  categoryLabel: string;
  subCategory: string;
  colorway: string;
  colorGroup: ColorGroup;
  experienceLevel: ExperienceLevel;
  isFree: boolean;
  description: string;
  recommendedFor: string[];
  defaultFont: FontId;
  defaultAccent: string;
  secondaryAccent: string;
  defaultSectionOrder: SectionId[];
  layout: {
    headerAlignment: HeaderAlignment;
    contactLayout: ContactLayout;
    headingStyle: HeadingStyle;
    datePlacement: DatePlacement;
    skillDisplay: SkillDisplay;
    nameSizePt: number;
    bodySizePt: number;
    headingSizePt: number;
    lineHeight: number;
    sectionGapPt: number;
    marginPt: number;
    bulletChar: '•' | '-' | '▪';
    showTopAccentBorder?: boolean;
  };
}
