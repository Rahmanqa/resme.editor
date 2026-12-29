import { describe, expect, it } from 'vitest';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import { renderResumePdfBuffer } from '../src/lib/pdfExport';
import { generateDocxBuffer } from '../src/lib/docxExport';
import { buildSanitizedAiPayload, requestAiSuggestion } from '../src/lib/aiClient';
import { TEMPLATES } from '../src/data/templates';
import { createEmptyResume, createSampleResume } from '../src/data/defaultResume';
import { isValidResumeData } from '../src/utils/storage';

async function extractPdfText(buffer: Uint8Array): Promise<string> {
  const loadingTask = pdfjsLib.getDocument({ data: buffer, verbosity: 0 });
  const doc = await loadingTask.promise;
  const pages: string[] = [];

  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .filter(Boolean);
    pages.push(strings.join(' '));
  }

  return pages.join('\n').replace(/\s+/g, ' ').trim();
}

describe('All 50 Templates PDF Reading Order, DOCX, Multi-Page & AI PII Stripping', () => {
  it('has all 50 distinct templates across all 10 categories', () => {
    expect(TEMPLATES.length).toBe(50);
    const ids = new Set(TEMPLATES.map((t) => t.id));
    expect(ids.size).toBe(50);
    const categories = new Set(TEMPLATES.map((t) => t.categoryLabel));
    expect(categories.size).toBe(10);
  });

  it.each(TEMPLATES.map((t) => [t.id, t]))(
    'renders %s template to real selectable PDF in exact reading order',
    async (templateId, template) => {
      const data = createSampleResume();
      data.settings.templateId = templateId;
      data.settings.fontId = template.defaultFont;
      data.sectionOrder = template.defaultSectionOrder.map((id) => ({ id, visible: true }));

      const buffer = await renderResumePdfBuffer(data);
      expect(buffer.byteLength).toBeGreaterThan(1000);

      const text = await extractPdfText(buffer);

      // Contact must appear first in body
      const contactTokens = [
        'Aarav Sharma',
        'Software Engineer (Full-Stack)',
        'aarav.sharma@example.com',
      ];
      let lastIndex = -1;
      for (const token of contactTokens) {
        const idx = text.indexOf(token, lastIndex + 1);
        expect(idx, `Expected "${token}" in ${templateId}`).toBeGreaterThan(lastIndex);
        lastIndex = idx;
      }

      // Section headings and representative content must follow exact sectionOrder
      const sectionProbe: Record<string, string[]> = {
        summary: ['Summary', 'Full-stack software engineer'],
        experience: ['Experience', 'FinStack Technologies'],
        education: ['Education', 'National Institute of Technology, Surathkal'],
        skills: ['Skills', 'TypeScript'],
        projects: ['Projects', 'QuickBill'],
        certifications: ['Certifications', 'AWS Certified Cloud Practitioner'],
        languages: ['Languages', 'Hindi (Native)'],
      };

      const isTitleCase =
        template.layout.headingStyle === 'title-case-rule' ||
        template.layout.headingStyle === 'bottom-accent-rule';

      for (const secId of template.defaultSectionOrder) {
        const [heading, sampleText] = sectionProbe[secId];
        const expectedHeading = isTitleCase ? heading : heading.toUpperCase();
        const hIdx = text.indexOf(expectedHeading, lastIndex + 1);
        expect(hIdx, `Expected heading "${expectedHeading}" in ${templateId}`).toBeGreaterThan(lastIndex);
        lastIndex = hIdx;

        const cIdx = text.indexOf(sampleText, lastIndex + 1);
        expect(cIdx, `Expected content "${sampleText}" in ${templateId}`).toBeGreaterThan(lastIndex);
        lastIndex = cIdx;
      }
    }
  );

  it('generates a valid DOCX zip archive', async () => {
    const data = createSampleResume();
    const buf = await generateDocxBuffer(data);
    expect(buf.byteLength).toBeGreaterThan(2000);
    // DOCX is a ZIP archive starting with 'PK' (0x50, 0x4B)
    expect(buf[0]).toBe(0x50);
    expect(buf[1]).toBe(0x4b);
  });

  it('strips all PII from AI payload and generates fact-based summary & skill suggestions', async () => {
    const data = createSampleResume();
    const payload = buildSanitizedAiPayload(data, 'write-from-details', 'Looking for React, Docker, Kubernetes');
    const serialized = JSON.stringify(payload);

    expect(serialized).not.toContain('Aarav Sharma');
    expect(serialized).not.toContain('aarav.sharma@example.com');
    expect(serialized).not.toContain('+91 98765 43210');
    expect(serialized).not.toContain('Bengaluru, India');
    expect(serialized).not.toContain('linkedin.com/in/aarav-sharma');

    const res = await requestAiSuggestion(data, 'write-from-details', 'Looking for React, Docker, Kubernetes');
    expect(res.summary.length).toBeGreaterThan(20);
    expect(res.unsupported_keywords).toContain('Kubernetes');
  });

  it('supports US Letter and multi-page resumes without truncation', async () => {
    const data = createSampleResume();
    data.settings.pageSize = 'LETTER';
    data.settings.pageTarget = 2;
    data.experience = Array.from({ length: 8 }, (_, idx) => ({
      id: `exp-${idx}`,
      role: `Senior Software Engineer ${idx + 1}`,
      company: `TechCorp ${idx + 1}`,
      location: 'Bengaluru, India',
      startDate: 'Jan 2020',
      endDate: 'Dec 2024',
      current: false,
      bullets: [
        'Architected high-throughput APIs handling 10M+ daily requests with 99.95% SLA.',
        'Mentored 6 junior engineers and cut CI build times by 45%.',
      ],
    }));

    const buffer = await renderResumePdfBuffer(data);
    const loadingTask = pdfjsLib.getDocument({ data: buffer.slice(), verbosity: 0 });
    const doc = await loadingTask.promise;
    expect(doc.numPages).toBeGreaterThanOrEqual(2);

    const text = await extractPdfText(buffer.slice());
    expect(text).toContain('Senior Software Engineer 8');
    expect(text).toContain('TechCorp 8');
  });

  it('handles empty fields without crashing', async () => {
    const empty = createEmptyResume();
    const buffer = await renderResumePdfBuffer(empty);
    const text = await extractPdfText(buffer);
    expect(text).toContain('Your Name');
  });

  it('validates resume JSON schema cleanly', () => {
    const sample = createSampleResume();
    expect(isValidResumeData(sample)).toBe(true);
    expect(isValidResumeData({ foo: 'bar' })).toBe(false);
    expect(isValidResumeData(null)).toBe(false);
  });
});
