import type { FontId } from '../types/resume';

export interface FontMeta {
  id: FontId;
  label: string;
  description: string;
  cssFamily: string;
  /** Standard PDF built-in font family (guaranteed zero network dependency and 100% ATS-safe) */
  pdfFamily: 'Helvetica' | 'Times-Roman';
}

export const ATS_FONTS: Record<FontId, FontMeta> = {
  inter: {
    id: 'inter',
    label: 'Inter',
    description: 'Clean modern sans-serif',
    cssFamily: "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    pdfFamily: 'Helvetica',
  },
  carlito: {
    id: 'carlito',
    label: 'Carlito (Calibri-style)',
    description: 'Warm, familiar corporate sans-serif',
    cssFamily: "'Carlito', 'Calibri', 'Segoe UI', Arial, sans-serif",
    pdfFamily: 'Helvetica',
  },
  'liberation-serif': {
    id: 'liberation-serif',
    label: 'Liberation Serif (Times-style)',
    description: 'Classic executive & academic serif',
    cssFamily: "'Liberation Serif', 'Times New Roman', Georgia, serif",
    pdfFamily: 'Times-Roman',
  },
  'ibm-plex-sans': {
    id: 'ibm-plex-sans',
    label: 'IBM Plex Sans',
    description: 'Crisp technical & engineering sans-serif',
    cssFamily: "'IBM Plex Sans', 'Segoe UI', Roboto, sans-serif",
    pdfFamily: 'Helvetica',
  },
  'source-sans-3': {
    id: 'source-sans-3',
    label: 'Source Sans 3',
    description: 'Readable, balanced humanist sans-serif',
    cssFamily: "'Source Sans 3', 'Segoe UI', Arial, sans-serif",
    pdfFamily: 'Helvetica',
  },
};

export const ATS_FONT_LIST: FontMeta[] = Object.values(ATS_FONTS);

export const ACCENT_PRESETS = [
  { name: 'Slate Navy', hex: '#1e3a5f' },
  { name: 'Indigo', hex: '#3730a3' },
  { name: 'Teal', hex: '#0f766e' },
  { name: 'Charcoal', hex: '#1f2937' },
  { name: 'Burgundy', hex: '#7f1d1d' },
  { name: 'Forest', hex: '#14532d' },
];
