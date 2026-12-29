import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  FileJson,
  RotateCcw,
  Undo2,
  Upload,
} from 'lucide-react';
import type {
  FontId,
  PageSize,
  PageTarget,
  ResumeData,
  SectionId,
  SpacingDensity,
} from '../../types/resume';
import { TEMPLATES, getTemplateById } from '../../data/templates';
import { ACCENT_PRESETS, ATS_FONT_LIST } from '../../data/fonts';
import {
  SECTION_LABELS,
  createEmptyResume,
} from '../../data/defaultResume';
import { getSampleResumeForTemplate } from '../../data/sampleByCategory';
import {
  exportResumeAsJson,
  isValidResumeData,
  loadResumeFromStorage,
  saveResumeToStorage,
} from '../../utils/storage';
import { ResumePreview } from './ResumePreview';
import { SectionForms, type EditorStep } from './SectionForms';

const STEPS: Array<{ id: EditorStep; label: string }> = [
  { id: 'contact', label: 'Contact' },
  { id: 'summary', label: 'Summary' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'languages', label: 'Languages' },
];

function isSampleEmail(email: string): boolean {
  const e = email.trim().toLowerCase();
  return e === '' || e.endsWith('@example.com');
}

export const ResumeEditor: React.FC = () => {
  const [resume, setResume] = useState<ResumeData>(() =>
    getSampleResumeForTemplate(getTemplateById('01-classic-black'))
  );
  const [hydrated, setHydrated] = useState(false);
  const [undoStack, setUndoStack] = useState<ResumeData[]>([]);
  const [activeStep, setActiveStep] = useState<EditorStep>('contact');
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');
  const [showSectionManager, setShowSectionManager] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isExportingDocx, setIsExportingDocx] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let loaded = loadResumeFromStorage();
    const params = new URLSearchParams(window.location.search);
    const urlTemplateId = params.get('template');
    if (urlTemplateId) {
      const tpl = getTemplateById(urlTemplateId);
      if (isSampleEmail(loaded.contact.email)) {
        loaded = getSampleResumeForTemplate(tpl);
        setStatusMsg(
          `Loaded ${tpl.name} (${tpl.categoryLabel}) with matching ${tpl.categoryLabel} sample details.`
        );
      } else {
        const visibilityMap = new Map(loaded.sectionOrder.map((s) => [s.id, s.visible]));
        loaded.sectionOrder = tpl.defaultSectionOrder.map((id) => ({
          id,
          visible: visibilityMap.get(id) ?? true,
        }));
        loaded.settings = {
          ...loaded.settings,
          templateId: tpl.id,
          accentColor: tpl.defaultAccent,
          fontId: tpl.defaultFont,
        };
        setStatusMsg(`Loaded ${tpl.name} (${tpl.categoryLabel}) template — all your data is preserved.`);
      }
      saveResumeToStorage(loaded);
    }
    resumeRef.current = loaded;
    setResume(loaded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const timer = window.setTimeout(() => {
      saveResumeToStorage(resume);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [resume, hydrated]);

  const resumeRef = useRef<ResumeData>(resume);
  useEffect(() => {
    resumeRef.current = resume;
  }, [resume]);

  const applyUpdate = (updater: (prev: ResumeData) => ResumeData) => {
    const prev = resumeRef.current;
    const next = { ...updater(prev), updatedAt: new Date().toISOString() };
    resumeRef.current = next;
    setUndoStack((stack) => [...stack.slice(-29), prev]);
    setResume(next);
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const previous = undoStack[undoStack.length - 1];
    resumeRef.current = previous;
    setUndoStack((stack) => stack.slice(0, -1));
    setResume(previous);
    setStatusMsg('Undid last change');
  };

  const handleTemplateSwitch = (templateId: string) => {
    const tpl = getTemplateById(templateId);
    const wasSample = isSampleEmail(resumeRef.current.contact.email);
    applyUpdate((prev) => {
      if (isSampleEmail(prev.contact.email)) {
        return getSampleResumeForTemplate(tpl);
      }
      const visibilityMap = new Map(prev.sectionOrder.map((s) => [s.id, s.visible]));
      return {
        ...prev,
        sectionOrder: tpl.defaultSectionOrder.map((id) => ({
          id,
          visible: visibilityMap.get(id) ?? true,
        })),
        settings: {
          ...prev.settings,
          templateId: tpl.id,
          accentColor: tpl.defaultAccent,
          fontId: tpl.defaultFont,
        },
      };
    });
    if (typeof window !== 'undefined') {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('template', tpl.id);
      window.history.replaceState({}, '', nextUrl.toString());
    }
    setStatusMsg(
      wasSample
        ? `Switched to ${tpl.name} (${tpl.categoryLabel}) with matching ${tpl.subCategory} sample details.`
        : `Switched to ${tpl.name} (${tpl.categoryLabel}) template — all data preserved.`
    );
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    applyUpdate((prev) => {
      if (target < 0 || target >= prev.sectionOrder.length) return prev;
      const copy = [...prev.sectionOrder];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      return { ...prev, sectionOrder: copy };
    });
  };

  const toggleSectionVisibility = (id: SectionId) => {
    applyUpdate((prev) => ({
      ...prev,
      sectionOrder: prev.sectionOrder.map((s) =>
        s.id === id ? { ...s, visible: !s.visible } : s
      ),
    }));
  };

  const handlePdfDownload = async () => {
    setIsExportingPdf(true);
    setStatusMsg(null);
    try {
      const { downloadResumePdf } = await import('../../lib/pdfExport');
      await downloadResumePdf(resume);
      setStatusMsg('PDF downloaded with selectable ATS-safe text.');
    } catch (err) {
      console.error(err);
      const detail = err instanceof Error ? err.message : 'Unknown error';
      setStatusMsg(`Could not generate PDF: ${detail}`);
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleDocxDownload = async () => {
    setIsExportingDocx(true);
    setStatusMsg(null);
    try {
      const { downloadResumeDocx } = await import('../../lib/docxExport');
      await downloadResumeDocx(resume);
      setStatusMsg('DOCX downloaded cleanly.');
    } catch (err) {
      console.error(err);
      setStatusMsg('Could not generate DOCX. Please try again.');
    } finally {
      setIsExportingDocx(false);
    }
  };

  const handleJsonImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as unknown;
      if (!isValidResumeData(parsed)) {
        setStatusMsg('Invalid resume JSON file.');
        return;
      }
      const validTpl = getTemplateById(parsed.settings.templateId);
      const normalized = {
        ...parsed,
        settings: { ...parsed.settings, templateId: validTpl.id },
      };
      applyUpdate(() => normalized);
      setStatusMsg('Resume imported successfully.');
    } catch {
      setStatusMsg('Failed to read JSON file.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const stepIndex = STEPS.findIndex((s) => s.id === activeStep);
  const activeTemplate = getTemplateById(resume.settings.templateId);
  const hasAnyContent =
    Boolean(resume.contact.fullName.trim()) ||
    Boolean(resume.summary.trim()) ||
    resume.experience.length > 0 ||
    resume.education.length > 0 ||
    resume.skills.some((g) => g.items.length > 0) ||
    resume.projects.length > 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
      {/* Top Toolbar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="template-select" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Template:
          </label>
          <select
            id="template-select"
            value={resume.settings.templateId}
            onChange={(e) => handleTemplateSwitch(e.target.value)}
            className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            {TEMPLATES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} — {t.categoryLabel}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleUndo}
            disabled={undoStack.length === 0}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Undo2 className="h-4 w-4" /> Undo
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => exportResumeAsJson(resume)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <FileJson className="h-4 w-4" /> Export JSON
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Upload className="h-4 w-4" /> Import JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleJsonImport}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => {
              if (window.confirm('Clear all fields and start blank?')) {
                applyUpdate(() => createEmptyResume());
              }
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" /> Blank
          </button>

          <button
            type="button"
            onClick={() => {
              const hasRealData = !isSampleEmail(resume.contact.email) && hasAnyContent;
              if (
                !hasRealData ||
                window.confirm(
                  `Replace current details with ${activeTemplate.categoryLabel} sample data?`
                )
              ) {
                applyUpdate(() => getSampleResumeForTemplate(activeTemplate));
                setStatusMsg(`Loaded ${activeTemplate.categoryLabel} sample data.`);
              }
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-amber-400 bg-amber-50 px-3 text-sm font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-100"
          >
            Load Sample
          </button>

          <button
            type="button"
            onClick={handlePdfDownload}
            disabled={isExportingPdf}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            <Download className="h-4 w-4" />
            {isExportingPdf ? 'Generating PDF...' : 'Download PDF'}
          </button>

          <button
            type="button"
            onClick={handleDocxDownload}
            disabled={isExportingDocx}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-indigo-600 px-4 text-sm font-semibold text-indigo-700 hover:bg-indigo-50 disabled:opacity-60 dark:border-indigo-400 dark:text-indigo-300 dark:hover:bg-indigo-950/50"
          >
            <Download className="h-4 w-4" />
            {isExportingDocx ? 'Generating DOCX...' : 'DOCX'}
          </button>
        </div>
      </div>

      {isSampleEmail(resume.contact.email) && resume.contact.email.trim() !== '' && (
        <div className="mb-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <strong>{activeTemplate.categoryLabel} Sample Data Loaded:</strong> This is starter sample
          data tailored to <strong>{activeTemplate.categoryLabel}</strong> roles. Replace these fields
          with your own real information, or click <strong>Blank</strong> above to start fresh.
        </div>
      )}

      {statusMsg && (
        <div
          role="status"
          className="mb-4 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm text-indigo-800 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-200"
        >
          {statusMsg}
        </div>
      )}

      {/* Mobile Edit / Preview Tabs */}
      <div className="mb-4 grid grid-cols-2 gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTab('edit')}
          className={`min-h-[44px] rounded-lg text-sm font-semibold ${
            mobileTab === 'edit'
              ? 'bg-indigo-600 text-white'
              : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
          }`}
        >
          Edit Form
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('preview')}
          className={`min-h-[44px] rounded-lg text-sm font-semibold ${
            mobileTab === 'preview'
              ? 'bg-indigo-600 text-white'
              : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
          }`}
        >
          Live Preview
        </button>
      </div>

      {/* Main Split Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Form */}
        <div className={`lg:col-span-6 ${mobileTab === 'edit' ? 'block' : 'hidden lg:block'}`}>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            {/* Step Pills */}
            <div className="mb-4 flex flex-wrap gap-1.5" role="tablist" aria-label="Resume sections">
              {STEPS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={activeStep === s.id}
                  onClick={() => setActiveStep(s.id)}
                  className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    activeStep === s.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <SectionForms step={activeStep} data={resume} onChange={applyUpdate} />

            {/* Prev / Next + Section Manager Toggle */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                disabled={stepIndex === 0}
                onClick={() => setActiveStep(STEPS[stepIndex - 1].id)}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </button>

              <button
                type="button"
                onClick={() => setShowSectionManager((v) => !v)}
                className="min-h-[44px] rounded-lg px-3 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/50"
              >
                {showSectionManager ? 'Hide Section Order' : 'Reorder / Hide Sections'}
              </button>

              <button
                type="button"
                disabled={stepIndex === STEPS.length - 1}
                onClick={() => setActiveStep(STEPS[stepIndex + 1].id)}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-40 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {showSectionManager && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Section Order &amp; Visibility
                </p>
                <ul className="space-y-1.5">
                  {resume.sectionOrder.map((sec, idx) => (
                    <li
                      key={sec.id}
                      className="flex items-center justify-between rounded-lg bg-white px-3 py-1.5 text-sm dark:bg-slate-900"
                    >
                      <span className={sec.visible ? 'font-medium' : 'line-through text-slate-400'}>
                        {SECTION_LABELS[sec.id]}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          aria-label={`Move ${SECTION_LABELS[sec.id]} up`}
                          disabled={idx === 0}
                          onClick={() => moveSection(idx, -1)}
                          className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
                        >
                          <ArrowUp className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Move ${SECTION_LABELS[sec.id]} down`}
                          disabled={idx === resume.sectionOrder.length - 1}
                          onClick={() => moveSection(idx, 1)}
                          className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
                        >
                          <ArrowDown className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          aria-label={sec.visible ? `Hide ${SECTION_LABELS[sec.id]}` : `Show ${SECTION_LABELS[sec.id]}`}
                          onClick={() => toggleSectionVisibility(sec.id)}
                          className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          {sec.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4 text-slate-400" />}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Right: Design Controls + Live Preview */}
        <div className={`lg:col-span-6 ${mobileTab === 'preview' ? 'block' : 'hidden lg:block'}`}>
          <div className="mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 text-xs dark:border-slate-800 dark:bg-slate-900">
            {/* Accent Colour */}
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-600 dark:text-slate-300">Accent:</span>
              {ACCENT_PRESETS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  title={c.name}
                  aria-label={`Accent color ${c.name}`}
                  onClick={() =>
                    applyUpdate((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, accentColor: c.hex },
                    }))
                  }
                  className={`h-7 w-7 rounded-full border-2 ${
                    resume.settings.accentColor === c.hex ? 'border-slate-900 dark:border-white scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>

            {/* Font */}
            <select
              aria-label="Resume font"
              value={resume.settings.fontId}
              onChange={(e) =>
                applyUpdate((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, fontId: e.target.value as FontId },
                }))
              }
              className="min-h-[36px] rounded-md border border-slate-300 bg-white px-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {ATS_FONT_LIST.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>

            {/* Spacing */}
            <select
              aria-label="Spacing density"
              value={resume.settings.spacing}
              onChange={(e) =>
                applyUpdate((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, spacing: e.target.value as SpacingDensity },
                }))
              }
              className="min-h-[36px] rounded-md border border-slate-300 bg-white px-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="compact">Compact</option>
              <option value="standard">Standard</option>
              <option value="relaxed">Relaxed</option>
            </select>

            {/* Page Size */}
            <select
              aria-label="Page size"
              value={resume.settings.pageSize}
              onChange={(e) =>
                applyUpdate((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, pageSize: e.target.value as PageSize },
                }))
              }
              className="min-h-[36px] rounded-md border border-slate-300 bg-white px-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="A4">A4</option>
              <option value="LETTER">Letter</option>
            </select>

            {/* Page Target */}
            <select
              aria-label="Page count target"
              value={resume.settings.pageTarget}
              onChange={(e) =>
                applyUpdate((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, pageTarget: Number(e.target.value) as PageTarget },
                }))
              }
              className="min-h-[36px] rounded-md border border-slate-300 bg-white px-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value={1}>1 Page</option>
              <option value={2}>2 Pages</option>
            </select>
          </div>

          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-600 dark:text-slate-300">
            <span>
              Selected Template:{' '}
              <strong className="text-slate-900 dark:text-white">{activeTemplate.name}</strong>{' '}
              <span className="text-slate-500 dark:text-slate-400">
                ({activeTemplate.categoryLabel} • {activeTemplate.colorway})
              </span>
            </span>
            <a
              href="/templates"
              className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Change Template
            </a>
          </div>

          <ResumePreview data={resume} />
        </div>
      </div>
    </div>
  );
};
