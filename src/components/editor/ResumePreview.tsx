import React from 'react';
import type { ResumeData, SectionId } from '../../types/resume';
import { getTemplateById } from '../../data/templates';
import { ATS_FONTS } from '../../data/fonts';
import { SECTION_LABELS } from '../../data/defaultResume';
import {
  SPACING_MULTIPLIER,
  formatContactLines,
  formatDateRange,
  hasSectionContent,
} from '../../lib/resumeHelpers';

interface ResumePreviewProps {
  data: ResumeData;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data }) => {
  const template = getTemplateById(data.settings.templateId);
  const { layout } = template;
  const accent = data.settings.accentColor || template.defaultAccent;
  const fontMeta = ATS_FONTS[data.settings.fontId] ?? ATS_FONTS.inter;
  const density = SPACING_MULTIPLIER[data.settings.spacing] ?? 1;

  const isLetter = data.settings.pageSize === 'LETTER';
  const pageWidthPt = isLetter ? 612 : 595.28;
  const pageMinHeightPt = isLetter ? 792 : 841.89;
  const marginPx = Math.round(layout.marginPt * 1.25 * density);
  const sectionGapPx = Math.round(layout.sectionGapPt * 1.3 * density);

  const contactLines = formatContactLines(data.contact, layout.contactLayout);

  const getHeadingStyle = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      fontSize: `${layout.headingSizePt}pt`,
      fontWeight: 700,
      marginBottom: `${Math.round(5 * density)}px`,
      color: '#111827',
    };

    switch (layout.headingStyle) {
      case 'uppercase-underline':
        return {
          ...base,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: accent,
          borderBottom: `1.5px solid ${accent}`,
          paddingBottom: '2px',
        };
      case 'left-accent-bar':
        return {
          ...base,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          borderLeft: `3.5px solid ${accent}`,
          paddingLeft: '8px',
        };
      case 'bottom-accent-rule':
        return {
          ...base,
          borderBottom: `1px solid ${accent}`,
          paddingBottom: '2px',
          color: accent,
        };
      case 'bold-caps-muted':
        return {
          ...base,
          textTransform: 'uppercase',
          letterSpacing: '0.09em',
          color: accent,
        };
      case 'title-case-rule':
        return {
          ...base,
          borderBottom: '1px solid #d1d5db',
          paddingBottom: '2px',
          color: accent,
        };
      case 'uppercase-clean':
      default:
        return {
          ...base,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
        };
    }
  };

  const renderSection = (sectionId: SectionId) => {
    if (!hasSectionContent(data, sectionId)) return null;
    const title = SECTION_LABELS[sectionId];

    return (
      <section key={sectionId} style={{ marginTop: `${sectionGapPx}px` }}>
        <h2 style={getHeadingStyle()}>{title}</h2>

        {sectionId === 'summary' && (
          <p style={{ margin: 0, whiteSpace: 'pre-line' }}>{data.summary.trim()}</p>
        )}

        {sectionId === 'experience' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: `${Math.round(8 * density)}px` }}>
            {data.experience.map((exp) => {
              const dateText = formatDateRange(exp.startDate, exp.endDate, exp.current);
              const metaLine = [exp.company, exp.location].filter(Boolean).join(' • ');
              return (
                <div key={exp.id}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: '8px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <strong style={{ fontSize: `${layout.bodySizePt + 0.5}pt`, color: '#111827' }}>
                      {exp.role || 'Role'}
                    </strong>
                    {layout.datePlacement === 'right' && dateText && (
                      <span style={{ fontSize: `${layout.bodySizePt - 0.5}pt`, color: '#4b5563' }}>
                        {dateText}
                      </span>
                    )}
                  </div>
                  {(metaLine || (layout.datePlacement !== 'right' && dateText)) && (
                    <div style={{ fontSize: `${layout.bodySizePt - 0.3}pt`, color: '#374151', marginBottom: '2px' }}>
                      {metaLine}
                      {layout.datePlacement === 'inline-pipe' && dateText ? ` | ${dateText}` : ''}
                      {layout.datePlacement === 'below-title' && dateText ? (
                        <div style={{ fontSize: `${layout.bodySizePt - 0.6}pt`, color: '#4b5563' }}>
                          {dateText}
                        </div>
                      ) : null}
                    </div>
                  )}
                  {exp.bullets.filter((b) => b.trim()).length > 0 && (
                    <ul style={{ margin: '2px 0 0 0', paddingLeft: '14px', listStyle: 'none' }}>
                      {exp.bullets
                        .filter((b) => b.trim())
                        .map((b, idx) => (
                          <li key={idx} style={{ position: 'relative', marginBottom: '2px' }}>
                            <span style={{ position: 'absolute', left: '-12px' }}>{layout.bulletChar}</span>
                            <span>{b}</span>
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {sectionId === 'education' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: `${Math.round(6 * density)}px` }}>
            {data.education.map((edu) => {
              const dateText = formatDateRange(edu.startDate, edu.endDate);
              const subLine = [edu.institution, edu.location, edu.grade].filter(Boolean).join(' • ');
              return (
                <div key={edu.id}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: '8px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <strong style={{ fontSize: `${layout.bodySizePt + 0.3}pt`, color: '#111827' }}>
                      {edu.degree || 'Degree'}
                    </strong>
                    {layout.datePlacement === 'right' && dateText && (
                      <span style={{ fontSize: `${layout.bodySizePt - 0.5}pt`, color: '#4b5563' }}>
                        {dateText}
                      </span>
                    )}
                  </div>
                  {(subLine || (layout.datePlacement !== 'right' && dateText)) && (
                    <div style={{ fontSize: `${layout.bodySizePt - 0.3}pt`, color: '#374151' }}>
                      {layout.datePlacement !== 'right'
                        ? [subLine, dateText].filter(Boolean).join(' | ')
                        : subLine}
                    </div>
                  )}
                  {edu.highlights.filter((h) => h.trim()).length > 0 && (
                    <ul style={{ margin: '2px 0 0 0', paddingLeft: '14px', listStyle: 'none' }}>
                      {edu.highlights
                        .filter((h) => h.trim())
                        .map((h, idx) => (
                          <li key={idx} style={{ position: 'relative' }}>
                            <span style={{ position: 'absolute', left: '-12px' }}>{layout.bulletChar}</span>
                            <span>{h}</span>
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {sectionId === 'skills' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {layout.skillDisplay === 'comma-list' ? (
              <p style={{ margin: 0 }}>
                {data.skills.flatMap((g) => g.items).filter(Boolean).join(', ')}
              </p>
            ) : (
              data.skills
                .filter((g) => g.items.length > 0)
                .map((group) => (
                  <div key={group.id}>
                    {group.category.trim() ? (
                      <span>
                        <strong>{group.category.trim()}: </strong>
                        {group.items.join(', ')}
                      </span>
                    ) : (
                      <span>{group.items.join(', ')}</span>
                    )}
                  </div>
                ))
            )}
          </div>
        )}

        {sectionId === 'projects' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: `${Math.round(7 * density)}px` }}>
            {data.projects.map((proj) => {
              const dateText = formatDateRange(proj.startDate, proj.endDate);
              return (
                <div key={proj.id}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: '8px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span>
                      <strong style={{ color: '#111827' }}>{proj.name || 'Project'}</strong>
                      {proj.techStack ? (
                        <span style={{ color: '#4b5563' }}> ({proj.techStack})</span>
                      ) : null}
                    </span>
                    {layout.datePlacement === 'right' && dateText && (
                      <span style={{ fontSize: `${layout.bodySizePt - 0.5}pt`, color: '#4b5563' }}>
                        {dateText}
                      </span>
                    )}
                  </div>
                  {(proj.link || (layout.datePlacement !== 'right' && dateText)) && (
                    <div style={{ fontSize: `${layout.bodySizePt - 0.6}pt`, color: '#4b5563' }}>
                      {layout.datePlacement !== 'right'
                        ? [proj.link, dateText].filter(Boolean).join(' | ')
                        : proj.link}
                    </div>
                  )}
                  {proj.bullets.filter((b) => b.trim()).length > 0 && (
                    <ul style={{ margin: '2px 0 0 0', paddingLeft: '14px', listStyle: 'none' }}>
                      {proj.bullets
                        .filter((b) => b.trim())
                        .map((b, idx) => (
                          <li key={idx} style={{ position: 'relative', marginBottom: '2px' }}>
                            <span style={{ position: 'absolute', left: '-12px' }}>{layout.bulletChar}</span>
                            <span>{b}</span>
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {sectionId === 'certifications' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {data.certifications.map((cert) => (
              <div
                key={cert.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: '12px',
                  flexWrap: 'nowrap',
                }}
              >
                <span style={{ flex: 1 }}>
                  <strong>{cert.name}</strong>
                  {cert.issuer ? ` — ${cert.issuer}` : ''}
                  {cert.credentialId ? ` (ID: ${cert.credentialId})` : ''}
                </span>
                {cert.date && (
                  <span style={{ color: '#4b5563', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    {cert.date}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {sectionId === 'languages' && (
          <p style={{ margin: 0 }}>
            {data.languages
              .filter((l) => l.language.trim())
              .map((l) => `${l.language.trim()} (${l.proficiency})`)
              .join(' • ')}
          </p>
        )}
      </section>
    );
  };

  return (
    <div
      className="bg-white text-gray-900 shadow-lg border border-slate-200 mx-auto overflow-hidden"
      style={{
        width: '100%',
        maxWidth: `${Math.round(pageWidthPt * 1.25)}px`,
        minHeight: `${Math.round(pageMinHeightPt * 1.05)}px`,
        fontFamily: fontMeta.cssFamily,
        fontSize: `${layout.bodySizePt}pt`,
        lineHeight: layout.lineHeight,
        borderTop: layout.showTopAccentBorder ? `5px solid ${accent}` : undefined,
        padding: `${marginPx}px`,
      }}
      aria-label="Live Resume Preview"
    >
      {/* Header / Contact in Body (ATS-safe) */}
      <header
        style={{
          textAlign: layout.headerAlignment,
          marginBottom: `${Math.round(8 * density)}px`,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: `${layout.nameSizePt}pt`,
            fontWeight: 700,
            color: accent,
            lineHeight: 1.15,
          }}
        >
          {data.contact.fullName.trim() || 'Your Name'}
        </h1>
        {data.contact.headline.trim() && (
          <p
            style={{
              margin: '2px 0 0 0',
              fontSize: `${layout.bodySizePt + 1}pt`,
              fontWeight: 600,
              color: '#374151',
            }}
          >
            {data.contact.headline.trim()}
          </p>
        )}
        {contactLines.length > 0 && (
          <div
            style={{
              marginTop: '4px',
              fontSize: `${layout.bodySizePt - 0.6}pt`,
              color: '#4b5563',
            }}
          >
            {contactLines.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        )}
      </header>

      {/* Ordered Visible Sections */}
      {data.sectionOrder
        .filter((s) => s.visible)
        .map((s) => renderSection(s.id))}
    </div>
  );
};
