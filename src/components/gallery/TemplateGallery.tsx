import React, { useEffect, useMemo, useState } from 'react';
import { Eye, X } from 'lucide-react';
import {
  COLOR_FILTERS,
  EXPERIENCE_FILTERS,
  TEMPLATES,
  TEMPLATE_CATEGORIES,
} from '../../data/templates';
import type {
  ColorGroup,
  ExperienceLevel,
  TemplateCategory,
  TemplateConfig,
} from '../../types/template';
import { getSampleResumeForTemplate } from '../../data/sampleByCategory';
import { ResumePreview } from '../editor/ResumePreview';

export const TemplateGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory | 'all'>('all');
  const [selectedColor, setSelectedColor] = useState<ColorGroup | 'all'>('all');
  const [selectedExperience, setSelectedExperience] = useState<ExperienceLevel | 'all'>('all');
  const [pricingFilter, setPricingFilter] = useState<'all' | 'free' | 'premium'>('all');
  const [query, setQuery] = useState('');
  const [previewTemplate, setPreviewTemplate] = useState<TemplateConfig | null>(null);

  useEffect(() => {
    if (!previewTemplate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewTemplate(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewTemplate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEMPLATES.filter((t) => {
      if (selectedCategory !== 'all' && t.category !== selectedCategory) return false;
      if (selectedColor !== 'all' && t.colorGroup !== selectedColor) return false;
      if (selectedExperience !== 'all' && t.experienceLevel !== selectedExperience) return false;
      if (pricingFilter === 'free' && !t.isFree) return false;
      if (pricingFilter === 'premium' && t.isFree) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q) ||
        t.subCategory.toLowerCase().includes(q) ||
        t.colorway.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, selectedColor, selectedExperience, pricingFilter, query]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedColor('all');
    setSelectedExperience('all');
    setPricingFilter('all');
    setQuery('');
  };

  return (
    <div className="space-y-6">
      {/* Search & Attribute Filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search templates (e.g. Developer, Navy, QA)..."
            aria-label="Search templates"
            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />

          <select
            aria-label="Filter by color"
            value={selectedColor}
            onChange={(e) => setSelectedColor(e.target.value as ColorGroup | 'all')}
            className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            {COLOR_FILTERS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by experience level"
            value={selectedExperience}
            onChange={(e) => setSelectedExperience(e.target.value as ExperienceLevel | 'all')}
            className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            {EXPERIENCE_FILTERS.map((exp) => (
              <option key={exp.id} value={exp.id}>
                {exp.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by Free or Premium"
            value={pricingFilter}
            onChange={(e) => setPricingFilter(e.target.value as 'all' | 'free' | 'premium')}
            className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            <option value="all">All Tiers (Free &amp; Premium)</option>
            <option value="free">Free Only (30)</option>
            <option value="premium">Premium (20)</option>
          </select>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Template categories">
          {TEMPLATE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat.id
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>
            Showing <strong>{filtered.length}</strong> of {TEMPLATES.length} ATS-friendly templates
          </span>
          {(selectedCategory !== 'all' ||
            selectedColor !== 'all' ||
            selectedExperience !== 'all' ||
            pricingFilter !== 'all' ||
            query) && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tpl) => {
          const previewData = getSampleResumeForTemplate(tpl);

          return (
            <article
              key={tpl.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              {/* Live HTML Thumbnail Preview */}
              <button
                type="button"
                onClick={() => setPreviewTemplate(tpl)}
                aria-label={`Open full preview of ${tpl.name}`}
                className="relative h-72 w-full overflow-hidden border-b border-slate-200 bg-slate-100 p-3 text-left cursor-pointer hover:bg-slate-200/70 transition dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900"
              >
                <div
                  className="pointer-events-none origin-top-left"
                  style={{ transform: 'scale(0.42)', width: '744px' }}
                >
                  <ResumePreview data={previewData} />
                </div>
                <span
                  className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide shadow-xs ${
                    tpl.isFree
                      ? 'bg-emerald-600 text-white'
                      : 'bg-amber-500 text-slate-950'
                  }`}
                >
                  {tpl.isFree ? 'Free' : 'Premium'}
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{tpl.name}</h2>
                    <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {tpl.categoryLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {tpl.subCategory} • {tpl.colorway}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{tpl.description}</p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewTemplate(tpl)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  >
                    <Eye className="h-4 w-4" /> Preview
                  </button>
                  <a
                    href={`/editor?template=${tpl.id}`}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-indigo-600 px-3 text-center text-sm font-semibold text-white hover:bg-indigo-700"
                  >
                    Use This Template
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
          <p>No templates matched your current filters.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 font-semibold text-indigo-600 underline dark:text-indigo-400"
          >
            Show all 50 templates
          </button>
        </div>
      )}

      {/* Full Preview Modal */}
      {previewTemplate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${previewTemplate.name} template preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          onClick={() => setPreviewTemplate(null)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {previewTemplate.name}
                  </h2>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      previewTemplate.isFree
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {previewTemplate.isFree ? 'Free' : 'Premium'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {previewTemplate.categoryLabel} • {previewTemplate.colorway} • Sample preview data
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={`/editor?template=${previewTemplate.id}`}
                  className="inline-flex min-h-[40px] items-center rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  Use This Template
                </a>
                <button
                  type="button"
                  aria-label="Close preview"
                  onClick={() => setPreviewTemplate(null)}
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="overflow-y-auto bg-slate-100 p-4 sm:p-6 dark:bg-slate-950">
              <ResumePreview data={getSampleResumeForTemplate(previewTemplate)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
