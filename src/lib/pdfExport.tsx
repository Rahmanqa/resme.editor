import React from 'react';
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  pdf,
} from '@react-pdf/renderer';
import type { ResumeData, SectionId } from '../types/resume';
import { getTemplateById } from '../data/templates';
import { ATS_FONTS } from '../data/fonts';
import { SECTION_LABELS } from '../data/defaultResume';
import {
  SPACING_MULTIPLIER,
  formatContactLines,
  formatDateRange,
  hasSectionContent,
} from './resumeHelpers';

export const ResumePdfDocument: React.FC<{ data: ResumeData }> = ({ data }) => {
  const template = getTemplateById(data.settings.templateId);
  const { layout } = template;
  const accent = data.settings.accentColor || template.defaultAccent;
  const fontMeta = ATS_FONTS[data.settings.fontId] ?? ATS_FONTS.inter;
  const fontFamily = fontMeta.pdfFamily;
  const boldFontFamily = fontFamily === 'Times-Roman' ? 'Times-Bold' : 'Helvetica-Bold';
  const density = SPACING_MULTIPLIER[data.settings.spacing] ?? 1;

  const margin = Math.round(layout.marginPt * density);
  const sectionGap = Math.round(layout.sectionGapPt * density);
  const contactLines = formatContactLines(data.contact, layout.contactLayout);

  const styles = StyleSheet.create({
    page: {
      fontFamily,
      fontSize: layout.bodySizePt,
      lineHeight: layout.lineHeight,
      color: '#111827',
      paddingTop: margin,
      paddingBottom: margin,
      paddingLeft: margin,
      paddingRight: margin,
      borderTopWidth: layout.showTopAccentBorder ? 4 : 0,
      borderTopColor: accent,
      borderTopStyle: 'solid',
    },
    header: {
      textAlign: layout.headerAlignment,
      marginBottom: Math.round(6 * density),
    },
    name: {
      fontFamily: boldFontFamily,
      fontSize: layout.nameSizePt,
      color: accent,
      lineHeight: 1.15,
    },
    headline: {
      fontFamily: boldFontFamily,
      fontSize: layout.bodySizePt + 1,
      color: '#374151',
      marginTop: 2,
    },
    contactWrap: {
      marginTop: 4,
      fontSize: layout.bodySizePt - 0.6,
      color: '#4b5563',
    },
    section: {
      marginTop: sectionGap,
    },
    heading: {
      fontFamily: boldFontFamily,
      fontSize: layout.headingSizePt,
      marginBottom: Math.round(4 * density),
      color:
        layout.headingStyle === 'uppercase-clean' || layout.headingStyle === 'left-accent-bar'
          ? '#111827'
          : accent,
      textTransform:
        layout.headingStyle === 'title-case-rule' || layout.headingStyle === 'bottom-accent-rule'
          ? 'none'
          : 'uppercase',
      borderBottomWidth:
        layout.headingStyle === 'uppercase-underline' ||
        layout.headingStyle === 'bottom-accent-rule' ||
        layout.headingStyle === 'title-case-rule'
          ? 1
          : 0,
      borderBottomColor:
        layout.headingStyle === 'title-case-rule' ? '#d1d5db' : accent,
      borderBottomStyle: 'solid',
      borderLeftWidth: layout.headingStyle === 'left-accent-bar' ? 3 : 0,
      borderLeftColor: accent,
      borderLeftStyle: 'solid',
      paddingLeft: layout.headingStyle === 'left-accent-bar' ? 6 : 0,
      paddingBottom:
        layout.headingStyle === 'uppercase-underline' ||
        layout.headingStyle === 'bottom-accent-rule' ||
        layout.headingStyle === 'title-case-rule'
          ? 2
          : 0,
    },
    rowBetween: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
    },
    itemTitle: {
      fontFamily: boldFontFamily,
      fontSize: layout.bodySizePt + 0.4,
      color: '#111827',
    },
    dateText: {
      fontSize: layout.bodySizePt - 0.5,
      color: '#4b5563',
    },
    subLine: {
      fontSize: layout.bodySizePt - 0.3,
      color: '#374151',
      marginBottom: 2,
    },
    bulletRow: {
      flexDirection: 'row',
      marginBottom: 1.5,
      paddingLeft: 4,
    },
    bulletChar: {
      width: 10,
      fontSize: layout.bodySizePt,
    },
    bulletText: {
      flex: 1,
    },
    itemGap: {
      marginBottom: Math.round(6 * density),
    },
  });

  const renderSection = (sectionId: SectionId) => {
    if (!hasSectionContent(data, sectionId)) return null;
    const title = SECTION_LABELS[sectionId];

    return (
      <View key={sectionId} style={styles.section}>
        <Text style={styles.heading}>{title}</Text>

        {sectionId === 'summary' && <Text>{data.summary.trim()}</Text>}

        {sectionId === 'experience' &&
          data.experience.map((exp) => {
            const dateText = formatDateRange(exp.startDate, exp.endDate, exp.current);
            const metaLine = [exp.company, exp.location].filter(Boolean).join(' • ');
            return (
              <View key={exp.id} style={styles.itemGap}>
                <View style={styles.rowBetween}>
                  <Text style={styles.itemTitle}>{exp.role || 'Role'}</Text>
                  {layout.datePlacement === 'right' && dateText ? (
                    <Text style={styles.dateText}>{dateText}</Text>
                  ) : null}
                </View>
                {metaLine || (layout.datePlacement !== 'right' && dateText) ? (
                  <Text style={styles.subLine}>
                    {metaLine}
                    {layout.datePlacement === 'inline-pipe' && dateText ? ` | ${dateText}` : ''}
                    {layout.datePlacement === 'below-title' && dateText ? `\n${dateText}` : ''}
                  </Text>
                ) : null}
                {exp.bullets
                  .filter((b) => b.trim())
                  .map((b, i) => (
                    <View key={i} style={styles.bulletRow}>
                      <Text style={styles.bulletChar}>{layout.bulletChar}</Text>
                      <Text style={styles.bulletText}>{b}</Text>
                    </View>
                  ))}
              </View>
            );
          })}

        {sectionId === 'education' &&
          data.education.map((edu) => {
            const dateText = formatDateRange(edu.startDate, edu.endDate);
            const subLine = [edu.institution, edu.location, edu.grade].filter(Boolean).join(' • ');
            return (
              <View key={edu.id} style={styles.itemGap}>
                <View style={styles.rowBetween}>
                  <Text style={styles.itemTitle}>{edu.degree || 'Degree'}</Text>
                  {layout.datePlacement === 'right' && dateText ? (
                    <Text style={styles.dateText}>{dateText}</Text>
                  ) : null}
                </View>
                <Text style={styles.subLine}>
                  {subLine}
                  {layout.datePlacement !== 'right' && dateText ? ` | ${dateText}` : ''}
                </Text>
                {edu.highlights
                  .filter((h) => h.trim())
                  .map((h, i) => (
                    <View key={i} style={styles.bulletRow}>
                      <Text style={styles.bulletChar}>{layout.bulletChar}</Text>
                      <Text style={styles.bulletText}>{h}</Text>
                    </View>
                  ))}
              </View>
            );
          })}

        {sectionId === 'skills' &&
          (layout.skillDisplay === 'comma-list' ? (
            <Text>{data.skills.flatMap((g) => g.items).filter(Boolean).join(', ')}</Text>
          ) : (
            data.skills
              .filter((g) => g.items.length > 0)
              .map((group) => (
                <Text key={group.id} style={{ marginBottom: 2 }}>
                  {group.category.trim() ? (
                    <>
                      <Text style={{ fontFamily: boldFontFamily }}>{group.category.trim()}: </Text>
                      {group.items.join(', ')}
                    </>
                  ) : (
                    group.items.join(', ')
                  )}
                </Text>
              ))
          ))}

        {sectionId === 'projects' &&
          data.projects.map((proj) => {
            const dateText = formatDateRange(proj.startDate, proj.endDate);
            return (
              <View key={proj.id} style={styles.itemGap}>
                <View style={styles.rowBetween}>
                  <Text>
                    <Text style={styles.itemTitle}>{proj.name || 'Project'}</Text>
                    {proj.techStack ? <Text style={styles.dateText}> ({proj.techStack})</Text> : null}
                  </Text>
                  {layout.datePlacement === 'right' && dateText ? (
                    <Text style={styles.dateText}>{dateText}</Text>
                  ) : null}
                </View>
                {proj.link ? <Text style={styles.dateText}>{proj.link}</Text> : null}
                {proj.bullets
                  .filter((b) => b.trim())
                  .map((b, i) => (
                    <View key={i} style={styles.bulletRow}>
                      <Text style={styles.bulletChar}>{layout.bulletChar}</Text>
                      <Text style={styles.bulletText}>{b}</Text>
                    </View>
                  ))}
              </View>
            );
          })}

        {sectionId === 'certifications' &&
          data.certifications.map((cert) => (
            <View key={cert.id} style={[styles.rowBetween, { marginBottom: 2 }]}>
              <Text>
                <Text style={{ fontFamily: boldFontFamily }}>{cert.name}</Text>
                {cert.issuer ? ` — ${cert.issuer}` : ''}
                {cert.credentialId ? ` (ID: ${cert.credentialId})` : ''}
              </Text>
              {cert.date ? <Text style={styles.dateText}>{cert.date}</Text> : null}
            </View>
          ))}

        {sectionId === 'languages' && (
          <Text>
            {data.languages
              .filter((l) => l.language.trim())
              .map((l) => `${l.language.trim()} (${l.proficiency})`)
              .join(' • ')}
          </Text>
        )}
      </View>
    );
  };

  return (
    <Document
      title={`${data.contact.fullName || 'Resume'} - Resme Editor`}
      author={data.contact.fullName || 'Resme Editor User'}
    >
      <Page size={data.settings.pageSize} style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.contact.fullName.trim() || 'Your Name'}</Text>
          {data.contact.headline.trim() ? (
            <Text style={styles.headline}>{data.contact.headline.trim()}</Text>
          ) : null}
          {contactLines.length > 0 ? (
            <View style={styles.contactWrap}>
              {contactLines.map((line, idx) => (
                <Text key={idx}>{line}</Text>
              ))}
            </View>
          ) : null}
        </View>

        {data.sectionOrder.filter((s) => s.visible).map((s) => renderSection(s.id))}
      </Page>
    </Document>
  );
};

export async function generatePdfBlob(data: ResumeData): Promise<Blob> {
  const instance = pdf(<ResumePdfDocument data={data} />);
  return await instance.toBlob();
}

export async function renderResumePdfBuffer(data: ResumeData): Promise<Uint8Array> {
  const instance = pdf(<ResumePdfDocument data={data} />);
  const blob = await instance.toBlob();
  return new Uint8Array(await blob.arrayBuffer());
}

export async function downloadResumePdf(data: ResumeData): Promise<void> {
  const blob = await generatePdfBlob(data);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName = (data.contact.fullName || 'resume')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  a.href = url;
  a.download = `${safeName || 'resume'}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
