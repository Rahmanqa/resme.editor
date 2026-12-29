import React, { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { AiAssistantPanel } from './AiAssistantPanel';
import type {
  CertificationItem,
  ContactInfo,
  EducationItem,
  ExperienceItem,
  LanguageItem,
  ProjectItem,
  ResumeData,
  SkillGroup,
} from '../../types/resume';

export type EditorStep =
  | 'contact'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'languages';

interface SectionFormsProps {
  step: EditorStep;
  data: ResumeData;
  onChange: (updater: (prev: ResumeData) => ResumeData) => void;
}

const inputCls =
  'w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';
const labelCls = 'block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1';
const cardCls =
  'rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3 dark:border-slate-800 dark:bg-slate-900/60';
const addBtnCls =
  'inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-indigo-600 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-950/50';
const delBtnCls =
  'inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40';

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

const SkillItemsInput: React.FC<{
  items: string[];
  onChange: (items: string[]) => void;
}> = ({ items, onChange }) => {
  const [raw, setRaw] = useState(() => items.join(', '));

  useEffect(() => {
    const parsedRaw = raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parsedRaw.join('|') !== items.join('|')) {
      setRaw(items.join(', '));
    }
  }, [items]);

  return (
    <input
      value={raw}
      onChange={(e) => {
        const next = e.target.value;
        setRaw(next);
        onChange(
          next
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        );
      }}
      placeholder="TypeScript, React, Node.js, SQL"
      className={inputCls}
    />
  );
};

export const SectionForms: React.FC<SectionFormsProps> = ({ step, data, onChange }) => {
  const updateContact = (field: keyof ContactInfo, value: string) => {
    onChange((prev) => ({
      ...prev,
      contact: { ...prev.contact, [field]: value },
    }));
  };

  if (step === 'contact') {
    const fields: Array<{ key: keyof ContactInfo; label: string; placeholder: string; type?: string }> = [
      { key: 'fullName', label: 'Full Name *', placeholder: 'e.g., Aarav Sharma or आरव शर्मा' },
      { key: 'headline', label: 'Target Role / Headline', placeholder: 'e.g., Software Engineer (Full-Stack)' },
      { key: 'email', label: 'Email *', placeholder: 'aarav.sharma@example.com', type: 'email' },
      { key: 'phone', label: 'Phone *', placeholder: '+91 98765 43210', type: 'tel' },
      { key: 'location', label: 'City, Country', placeholder: 'Bengaluru, India' },
      { key: 'linkedin', label: 'LinkedIn URL', placeholder: 'linkedin.com/in/aarav-sharma' },
      { key: 'github', label: 'GitHub / Portfolio', placeholder: 'github.com/aaravsharma' },
      { key: 'website', label: 'Website', placeholder: 'aaravsharma.dev' },
    ];
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key} className={f.key === 'fullName' || f.key === 'headline' ? 'sm:col-span-2' : ''}>
            <label htmlFor={`contact-${f.key}`} className={labelCls}>
              {f.label}
            </label>
            <input
              id={`contact-${f.key}`}
              type={f.type ?? 'text'}
              value={data.contact[f.key]}
              onChange={(e) => updateContact(f.key, e.target.value)}
              placeholder={f.placeholder}
              className={inputCls}
            />
          </div>
        ))}
      </div>
    );
  }

  if (step === 'summary') {
    return (
      <div className="space-y-3">
        <label htmlFor="resume-summary" className={labelCls}>
          Professional Summary (3–4 lines recommended)
        </label>
        <textarea
          id="resume-summary"
          rows={5}
          value={data.summary}
          onChange={(e) => onChange((prev) => ({ ...prev, summary: e.target.value }))}
          placeholder="Summarize your experience, top skills, and 1–2 measurable achievements."
          className={`${inputCls} min-h-[120px]`}
        />
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Tip: Avoid first-person pronouns (&ldquo;I&rdquo;, &ldquo;my&rdquo;) and include concrete metrics.
        </p>
        <AiAssistantPanel
          area="summary"
          data={data}
          onAcceptSummary={(nextSummary) =>
            onChange((prev) => ({ ...prev, summary: nextSummary }))
          }
        />
      </div>
    );
  }

  if (step === 'experience') {
    const updateExp = (id: string, patch: Partial<ExperienceItem>) => {
      onChange((prev) => ({
        ...prev,
        experience: prev.experience.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      }));
    };
    const addExp = () => {
      onChange((prev) => ({
        ...prev,
        experience: [
          ...prev.experience,
          {
            id: uid('exp'),
            role: '',
            company: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            bullets: [''],
          },
        ],
      }));
    };
    const removeExp = (id: string) => {
      onChange((prev) => ({
        ...prev,
        experience: prev.experience.filter((item) => item.id !== id),
      }));
    };

    return (
      <div className="space-y-4">
        {data.experience.map((exp, idx) => (
          <div key={exp.id} className={cardCls}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Experience #{idx + 1}
              </span>
              <button
                type="button"
                aria-label={`Delete experience ${idx + 1}`}
                onClick={() => removeExp(exp.id)}
                className={delBtnCls}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Job Title</label>
                <input
                  value={exp.role}
                  onChange={(e) => updateExp(exp.id, { role: e.target.value })}
                  placeholder="Software Engineer"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Company</label>
                <input
                  value={exp.company}
                  onChange={(e) => updateExp(exp.id, { company: e.target.value })}
                  placeholder="FinStack Technologies"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Location</label>
                <input
                  value={exp.location}
                  onChange={(e) => updateExp(exp.id, { location: e.target.value })}
                  placeholder="Bengaluru, India"
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className={labelCls}>Start Date</label>
                  <input
                    value={exp.startDate}
                    onChange={(e) => updateExp(exp.id, { startDate: e.target.value })}
                    placeholder="Jul 2023"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>End Date</label>
                  <input
                    value={exp.current ? 'Present' : exp.endDate}
                    disabled={exp.current}
                    onChange={(e) => updateExp(exp.id, { endDate: e.target.value })}
                    placeholder="May 2025"
                    className={`${inputCls} disabled:opacity-60`}
                  />
                </div>
              </div>
            </div>
            <label className="inline-flex min-h-[44px] items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={exp.current}
                onChange={(e) => updateExp(exp.id, { current: e.target.checked })}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600"
              />
              I currently work here
            </label>
            <div>
              <label className={labelCls}>Impact Bullets (one per line)</label>
              <textarea
                rows={4}
                value={exp.bullets.join('\n')}
                onChange={(e) => updateExp(exp.id, { bullets: e.target.value.split('\n') })}
                placeholder="Reduced API latency by 40%..."
                className={`${inputCls} min-h-[96px]`}
              />
            </div>
          </div>
        ))}
        <button type="button" onClick={addExp} className={addBtnCls}>
          <Plus className="h-4 w-4" /> Add Experience
        </button>
      </div>
    );
  }

  if (step === 'education') {
    const updateEdu = (id: string, patch: Partial<EducationItem>) => {
      onChange((prev) => ({
        ...prev,
        education: prev.education.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      }));
    };
    const addEdu = () => {
      onChange((prev) => ({
        ...prev,
        education: [
          ...prev.education,
          {
            id: uid('edu'),
            degree: '',
            institution: '',
            location: '',
            startDate: '',
            endDate: '',
            grade: '',
            highlights: [],
          },
        ],
      }));
    };
    const removeEdu = (id: string) => {
      onChange((prev) => ({
        ...prev,
        education: prev.education.filter((item) => item.id !== id),
      }));
    };

    return (
      <div className="space-y-4">
        {data.education.map((edu, idx) => (
          <div key={edu.id} className={cardCls}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Education #{idx + 1}
              </span>
              <button
                type="button"
                aria-label={`Delete education ${idx + 1}`}
                onClick={() => removeEdu(edu.id)}
                className={delBtnCls}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelCls}>Degree / Program</label>
                <input
                  value={edu.degree}
                  onChange={(e) => updateEdu(edu.id, { degree: e.target.value })}
                  placeholder="B.Tech in Computer Science"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Institution</label>
                <input
                  value={edu.institution}
                  onChange={(e) => updateEdu(edu.id, { institution: e.target.value })}
                  placeholder="NIT Surathkal"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>CGPA / Percentage</label>
                <input
                  value={edu.grade}
                  onChange={(e) => updateEdu(edu.id, { grade: e.target.value })}
                  placeholder="8.7 / 10 CGPA"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Start Date</label>
                <input
                  value={edu.startDate}
                  onChange={(e) => updateEdu(edu.id, { startDate: e.target.value })}
                  placeholder="Aug 2019"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>End Date</label>
                <input
                  value={edu.endDate}
                  onChange={(e) => updateEdu(edu.id, { endDate: e.target.value })}
                  placeholder="May 2023"
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Highlights / Coursework (one per line)</label>
              <textarea
                rows={2}
                value={edu.highlights.join('\n')}
                onChange={(e) => updateEdu(edu.id, { highlights: e.target.value.split('\n') })}
                placeholder="Relevant Coursework: Data Structures, DBMS"
                className={`${inputCls} min-h-[64px]`}
              />
            </div>
          </div>
        ))}
        <button type="button" onClick={addEdu} className={addBtnCls}>
          <Plus className="h-4 w-4" /> Add Education
        </button>
      </div>
    );
  }

  if (step === 'skills') {
    const updateGroup = (id: string, patch: Partial<SkillGroup>) => {
      onChange((prev) => ({
        ...prev,
        skills: prev.skills.map((g) => (g.id === id ? { ...g, ...patch } : g)),
      }));
    };
    const addGroup = () => {
      onChange((prev) => ({
        ...prev,
        skills: [...prev.skills, { id: uid('skill'), category: '', items: [] }],
      }));
    };
    const removeGroup = (id: string) => {
      onChange((prev) => ({
        ...prev,
        skills: prev.skills.filter((g) => g.id !== id),
      }));
    };

    return (
      <div className="space-y-4">
        {data.skills.map((group, idx) => (
          <div key={group.id} className={cardCls}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Skill Group #{idx + 1}
              </span>
              <button
                type="button"
                aria-label={`Delete skill group ${idx + 1}`}
                onClick={() => removeGroup(group.id)}
                className={delBtnCls}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div>
              <label className={labelCls}>Category (optional)</label>
              <input
                value={group.category}
                onChange={(e) => updateGroup(group.id, { category: e.target.value })}
                placeholder="e.g., Languages & Frameworks"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Skills (comma-separated)</label>
              <SkillItemsInput
                items={group.items}
                onChange={(items) => updateGroup(group.id, { items })}
              />
            </div>
          </div>
        ))}
        <button type="button" onClick={addGroup} className={addBtnCls}>
          <Plus className="h-4 w-4" /> Add Skill Group
        </button>
        <AiAssistantPanel
          area="skills"
          data={data}
          onAddSkills={(skillsToAdd) => {
            if (skillsToAdd.length === 0) return;
            onChange((prev) => {
              const existingLower = new Set(
                prev.skills.flatMap((g) => g.items).map((s) => s.toLowerCase())
              );
              const uniqueNew = skillsToAdd.filter((s) => !existingLower.has(s.toLowerCase()));
              if (uniqueNew.length === 0) return prev;
              if (prev.skills.length === 0) {
                return {
                  ...prev,
                  skills: [{ id: uid('skill'), category: 'Suggested Skills', items: uniqueNew }],
                };
              }
              const updated = [...prev.skills];
              updated[0] = {
                ...updated[0],
                items: [...updated[0].items, ...uniqueNew],
              };
              return { ...prev, skills: updated };
            });
          }}
        />
      </div>
    );
  }

  if (step === 'projects') {
    const updateProj = (id: string, patch: Partial<ProjectItem>) => {
      onChange((prev) => ({
        ...prev,
        projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      }));
    };
    const addProj = () => {
      onChange((prev) => ({
        ...prev,
        projects: [
          ...prev.projects,
          { id: uid('proj'), name: '', techStack: '', link: '', startDate: '', endDate: '', bullets: [''] },
        ],
      }));
    };
    const removeProj = (id: string) => {
      onChange((prev) => ({
        ...prev,
        projects: prev.projects.filter((p) => p.id !== id),
      }));
    };

    return (
      <div className="space-y-4">
        {data.projects.map((proj, idx) => (
          <div key={proj.id} className={cardCls}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Project #{idx + 1}
              </span>
              <button
                type="button"
                aria-label={`Delete project ${idx + 1}`}
                onClick={() => removeProj(proj.id)}
                className={delBtnCls}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Project Name</label>
                <input
                  value={proj.name}
                  onChange={(e) => updateProj(proj.id, { name: e.target.value })}
                  placeholder="QuickBill — GST Invoice Generator"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Tech Stack</label>
                <input
                  value={proj.techStack}
                  onChange={(e) => updateProj(proj.id, { techStack: e.target.value })}
                  placeholder="React, TypeScript"
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Link</label>
                <input
                  value={proj.link}
                  onChange={(e) => updateProj(proj.id, { link: e.target.value })}
                  placeholder="github.com/user/project"
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Bullets (one per line)</label>
              <textarea
                rows={3}
                value={proj.bullets.join('\n')}
                onChange={(e) => updateProj(proj.id, { bullets: e.target.value.split('\n') })}
                placeholder="Built offline-first invoice app..."
                className={`${inputCls} min-h-[72px]`}
              />
            </div>
          </div>
        ))}
        <button type="button" onClick={addProj} className={addBtnCls}>
          <Plus className="h-4 w-4" /> Add Project
        </button>
      </div>
    );
  }

  if (step === 'certifications') {
    const updateCert = (id: string, patch: Partial<CertificationItem>) => {
      onChange((prev) => ({
        ...prev,
        certifications: prev.certifications.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      }));
    };
    const addCert = () => {
      onChange((prev) => ({
        ...prev,
        certifications: [
          ...prev.certifications,
          { id: uid('cert'), name: '', issuer: '', date: '', credentialId: '' },
        ],
      }));
    };
    const removeCert = (id: string) => {
      onChange((prev) => ({
        ...prev,
        certifications: prev.certifications.filter((c) => c.id !== id),
      }));
    };

    return (
      <div className="space-y-4">
        {data.certifications.map((cert, idx) => (
          <div key={cert.id} className={cardCls}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Certification #{idx + 1}
              </span>
              <button
                type="button"
                aria-label={`Delete certification ${idx + 1}`}
                onClick={() => removeCert(cert.id)}
                className={delBtnCls}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Certification Name</label>
                <input
                  value={cert.name}
                  onChange={(e) => updateCert(cert.id, { name: e.target.value })}
                  placeholder="AWS Certified Cloud Practitioner"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Issuer</label>
                <input
                  value={cert.issuer}
                  onChange={(e) => updateCert(cert.id, { issuer: e.target.value })}
                  placeholder="Amazon Web Services"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Date</label>
                <input
                  value={cert.date}
                  onChange={(e) => updateCert(cert.id, { date: e.target.value })}
                  placeholder="Aug 2024"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Credential ID (optional)</label>
                <input
                  value={cert.credentialId}
                  onChange={(e) => updateCert(cert.id, { credentialId: e.target.value })}
                  placeholder="AWS-CCP-2024"
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        ))}
        <button type="button" onClick={addCert} className={addBtnCls}>
          <Plus className="h-4 w-4" /> Add Certification
        </button>
      </div>
    );
  }

  // languages
  const updateLang = (id: string, patch: Partial<LanguageItem>) => {
    onChange((prev) => ({
      ...prev,
      languages: prev.languages.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    }));
  };
  const addLang = () => {
    onChange((prev) => ({
      ...prev,
      languages: [...prev.languages, { id: uid('lang'), language: '', proficiency: 'Professional' }],
    }));
  };
  const removeLang = (id: string) => {
    onChange((prev) => ({
      ...prev,
      languages: prev.languages.filter((l) => l.id !== id),
    }));
  };

  return (
    <div className="space-y-4">
      {data.languages.map((lang, idx) => (
        <div
          key={lang.id}
          className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-wrap items-end gap-3 dark:border-slate-800 dark:bg-slate-900/60"
        >
          <div className="min-w-[140px] flex-1">
            <label className={labelCls}>Language #{idx + 1}</label>
            <input
              value={lang.language}
              onChange={(e) => updateLang(lang.id, { language: e.target.value })}
              placeholder="Hindi / English"
              className={inputCls}
            />
          </div>
          <div className="w-36 sm:w-40">
            <label className={labelCls}>Proficiency</label>
            <select
              value={lang.proficiency}
              onChange={(e) =>
                updateLang(lang.id, {
                  proficiency: e.target.value as LanguageItem['proficiency'],
                })
              }
              className={inputCls}
            >
              <option value="Native">Native</option>
              <option value="Fluent">Fluent</option>
              <option value="Professional">Professional</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Basic">Basic</option>
            </select>
          </div>
          <button
            type="button"
            aria-label={`Delete language ${idx + 1}`}
            onClick={() => removeLang(lang.id)}
            className={delBtnCls}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ))}
      <button type="button" onClick={addLang} className={addBtnCls}>
        <Plus className="h-4 w-4" /> Add Language
      </button>
    </div>
  );
};
