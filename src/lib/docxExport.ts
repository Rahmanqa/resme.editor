import {
  AlignmentType,
  BorderStyle,
  Document,
  Packer,
  Paragraph,
  TabStopType,
  TextRun,
} from 'docx';
import type { ResumeData, SectionId } from '../types/resume';
import { getTemplateById } from '../data/templates';
import { SECTION_LABELS } from '../data/defaultResume';
import {
  SPACING_MULTIPLIER,
  formatContactLines,
  formatDateRange,
  hasSectionContent,
} from './resumeHelpers';

function ptToHalfPt(pt: number): number {
  return Math.round(pt * 2);
}

function ptToTwip(pt: number): number {
  return Math.round(pt * 20);
}

export function buildDocxDocument(data: ResumeData): Document {
  const template = getTemplateById(data.settings.templateId);
  const { layout } = template;
  const accentHex = (data.settings.accentColor || template.defaultAccent).replace('#', '');
  const density = SPACING_MULTIPLIER[data.settings.spacing] ?? 1;
  const isLetter = data.settings.pageSize === 'LETTER';

  // Page dimensions in twips (1 inch = 1440 twips)
  const pageWidthTwip = isLetter ? 12240 : 11906;
  const pageHeightTwip = isLetter ? 15840 : 16838;
  const marginTwip = ptToTwip(layout.marginPt * density);
  const contentWidthTwip = pageWidthTwip - marginTwip * 2;

  const fontName =
    data.settings.fontId === 'liberation-serif'
      ? 'Times New Roman'
      : data.settings.fontId === 'carlito'
        ? 'Calibri'
        : 'Arial';

  const headerAlign =
    layout.headerAlignment === 'center' ? AlignmentType.CENTER : AlignmentType.LEFT;

  const children: Paragraph[] = [];

  // Name
  children.push(
    new Paragraph({
      alignment: headerAlign,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: data.contact.fullName.trim() || 'Your Name',
          bold: true,
          size: ptToHalfPt(layout.nameSizePt),
          color: accentHex,
          font: fontName,
        }),
      ],
    })
  );

  // Headline
  if (data.contact.headline.trim()) {
    children.push(
      new Paragraph({
        alignment: headerAlign,
        spacing: { after: 40 },
        children: [
          new TextRun({
            text: data.contact.headline.trim(),
            bold: true,
            size: ptToHalfPt(layout.bodySizePt + 1),
            color: '374151',
            font: fontName,
          }),
        ],
      })
    );
  }

  // Contact in body (ATS-safe)
  const contactLines = formatContactLines(data.contact, layout.contactLayout);
  for (const line of contactLines) {
    children.push(
      new Paragraph({
        alignment: headerAlign,
        spacing: { after: 30 },
        children: [
          new TextRun({
            text: line,
            size: ptToHalfPt(layout.bodySizePt - 0.5),
            color: '4B5563',
            font: fontName,
          }),
        ],
      })
    );
  }

  const addHeading = (title: string) => {
    const isTitleCase =
      layout.headingStyle === 'title-case-rule' ||
      layout.headingStyle === 'bottom-accent-rule';
    const hasBottomRule =
      layout.headingStyle === 'uppercase-underline' ||
      layout.headingStyle === 'bottom-accent-rule' ||
      layout.headingStyle === 'title-case-rule';

    children.push(
      new Paragraph({
        spacing: {
          before: ptToTwip(layout.sectionGapPt * density),
          after: ptToTwip(4 * density),
        },
        border: hasBottomRule
          ? {
              bottom: {
                style: BorderStyle.SINGLE,
                size: 6,
                color: layout.headingStyle === 'title-case-rule' ? 'D1D5DB' : accentHex,
              },
            }
          : layout.headingStyle === 'left-accent-bar'
            ? {
                left: {
                  style: BorderStyle.SINGLE,
                  size: 18,
                  color: accentHex,
                  space: 6,
                },
              }
            : undefined,
        children: [
          new TextRun({
            text: isTitleCase ? title : title.toUpperCase(),
            bold: true,
            size: ptToHalfPt(layout.headingSizePt),
            color:
              layout.headingStyle === 'uppercase-clean' ||
              layout.headingStyle === 'left-accent-bar'
                ? '111827'
                : accentHex,
            font: fontName,
          }),
        ],
      })
    );
  };

  const addBullet = (text: string) => {
    children.push(
      new Paragraph({
        spacing: { after: 35 },
        indent: { left: 260, hanging: 160 },
        children: [
          new TextRun({
            text: `${layout.bulletChar}  ${text}`,
            size: ptToHalfPt(layout.bodySizePt),
            color: '111827',
            font: fontName,
          }),
        ],
      })
    );
  };

  const addRowWithRightDate = (title: string, dateText: string) => {
    if (layout.datePlacement === 'right' && dateText) {
      children.push(
        new Paragraph({
          spacing: { before: 60, after: 20 },
          tabStops: [{ type: TabStopType.RIGHT, position: contentWidthTwip }],
          children: [
            new TextRun({
              text: title,
              bold: true,
              size: ptToHalfPt(layout.bodySizePt + 0.4),
              color: '111827',
              font: fontName,
            }),
            new TextRun({
              text: `\t${dateText}`,
              size: ptToHalfPt(layout.bodySizePt - 0.5),
              color: '4B5563',
              font: fontName,
            }),
          ],
        })
      );
    } else {
      children.push(
        new Paragraph({
          spacing: { before: 60, after: 20 },
          children: [
            new TextRun({
              text: title,
              bold: true,
              size: ptToHalfPt(layout.bodySizePt + 0.4),
              color: '111827',
              font: fontName,
            }),
          ],
        })
      );
    }
  };

  const renderSection = (sectionId: SectionId) => {
    if (!hasSectionContent(data, sectionId)) return;
    addHeading(SECTION_LABELS[sectionId]);

    if (sectionId === 'summary') {
      children.push(
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({
              text: data.summary.trim(),
              size: ptToHalfPt(layout.bodySizePt),
              color: '111827',
              font: fontName,
            }),
          ],
        })
      );
    }

    if (sectionId === 'experience') {
      for (const exp of data.experience) {
        const dateText = formatDateRange(exp.startDate, exp.endDate, exp.current);
        addRowWithRightDate(exp.role || 'Role', dateText);
        const metaLine = [exp.company, exp.location].filter(Boolean).join(' • ');
        const subText =
          layout.datePlacement !== 'right' && dateText
            ? [metaLine, dateText].filter(Boolean).join(' | ')
            : metaLine;
        if (subText) {
          children.push(
            new Paragraph({
              spacing: { after: 30 },
              children: [
                new TextRun({
                  text: subText,
                  size: ptToHalfPt(layout.bodySizePt - 0.3),
                  color: '374151',
                  font: fontName,
                }),
              ],
            })
          );
        }
        for (const b of exp.bullets.filter((x) => x.trim())) {
          addBullet(b.trim());
        }
      }
    }

    if (sectionId === 'education') {
      for (const edu of data.education) {
        const dateText = formatDateRange(edu.startDate, edu.endDate);
        addRowWithRightDate(edu.degree || 'Degree', dateText);
        const metaLine = [edu.institution, edu.location, edu.grade].filter(Boolean).join(' • ');
        const subText =
          layout.datePlacement !== 'right' && dateText
            ? [metaLine, dateText].filter(Boolean).join(' | ')
            : metaLine;
        if (subText) {
          children.push(
            new Paragraph({
              spacing: { after: 30 },
              children: [
                new TextRun({
                  text: subText,
                  size: ptToHalfPt(layout.bodySizePt - 0.3),
                  color: '374151',
                  font: fontName,
                }),
              ],
            })
          );
        }
        for (const h of edu.highlights.filter((x) => x.trim())) {
          addBullet(h.trim());
        }
      }
    }

    if (sectionId === 'skills') {
      if (layout.skillDisplay === 'comma-list') {
        children.push(
          new Paragraph({
            spacing: { after: 50 },
            children: [
              new TextRun({
                text: data.skills.flatMap((g) => g.items).filter(Boolean).join(', '),
                size: ptToHalfPt(layout.bodySizePt),
                color: '111827',
                font: fontName,
              }),
            ],
          })
        );
      } else {
        for (const group of data.skills.filter((g) => g.items.length > 0)) {
          const runs: TextRun[] = [];
          if (group.category.trim()) {
            runs.push(
              new TextRun({
                text: `${group.category.trim()}: `,
                bold: true,
                size: ptToHalfPt(layout.bodySizePt),
                color: '111827',
                font: fontName,
              })
            );
          }
          runs.push(
            new TextRun({
              text: group.items.join(', '),
              size: ptToHalfPt(layout.bodySizePt),
              color: '111827',
              font: fontName,
            })
          );
          children.push(new Paragraph({ spacing: { after: 35 }, children: runs }));
        }
      }
    }

    if (sectionId === 'projects') {
      for (const proj of data.projects) {
        const dateText = formatDateRange(proj.startDate, proj.endDate);
        const title = proj.techStack ? `${proj.name} (${proj.techStack})` : proj.name;
        addRowWithRightDate(title || 'Project', dateText);
        if (proj.link.trim()) {
          children.push(
            new Paragraph({
              spacing: { after: 25 },
              children: [
                new TextRun({
                  text: proj.link.trim(),
                  size: ptToHalfPt(layout.bodySizePt - 0.5),
                  color: '4B5563',
                  font: fontName,
                }),
              ],
            })
          );
        }
        for (const b of proj.bullets.filter((x) => x.trim())) {
          addBullet(b.trim());
        }
      }
    }

    if (sectionId === 'certifications') {
      for (const cert of data.certifications) {
        const title = [cert.name, cert.issuer].filter(Boolean).join(' — ');
        addRowWithRightDate(
          cert.credentialId ? `${title} (ID: ${cert.credentialId})` : title,
          cert.date
        );
      }
    }

    if (sectionId === 'languages') {
      children.push(
        new Paragraph({
          spacing: { after: 50 },
          children: [
            new TextRun({
              text: data.languages
                .filter((l) => l.language.trim())
                .map((l) => `${l.language.trim()} (${l.proficiency})`)
                .join(' • '),
              size: ptToHalfPt(layout.bodySizePt),
              color: '111827',
              font: fontName,
            }),
          ],
        })
      );
    }
  };

  for (const sec of data.sectionOrder) {
    if (sec.visible) renderSection(sec.id);
  }

  return new Document({
    sections: [
      {
        properties: {
          page: {
            size: { width: pageWidthTwip, height: pageHeightTwip },
            margin: {
              top: marginTwip,
              bottom: marginTwip,
              left: marginTwip,
              right: marginTwip,
            },
          },
        },
        children,
      },
    ],
  });
}

export async function generateDocxBuffer(data: ResumeData): Promise<Uint8Array> {
  const doc = buildDocxDocument(data);
  const blob = await Packer.toBlob(doc);
  return new Uint8Array(await blob.arrayBuffer());
}

export async function downloadResumeDocx(data: ResumeData): Promise<void> {
  const doc = buildDocxDocument(data);
  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName = (data.contact.fullName || 'resume')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  a.href = url;
  a.download = `${safeName || 'resume'}.docx`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
