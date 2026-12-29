import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, FileText, Info, XCircle } from 'lucide-react';
import type { AtsReport } from '../../types/ats';
import { analyzeResumeData, analyzeResumeText } from '../../lib/atsChecker';
import { loadResumeFromStorage } from '../../utils/storage';

export const AtsCheckerApp: React.FC = () => {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [report, setReport] = useState<AtsReport | null>(null);
  const [sourceLabel, setSourceLabel] = useState<'text' | 'editor'>('text');

  const handleLoadFromEditor = () => {
    const data = loadResumeFromStorage();
    const res = analyzeResumeData(data, jobDescription);
    setReport(res);
    setSourceLabel('editor');
  };

  const handleAnalyzeText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim()) return;
    const res = analyzeResumeText(resumeText, jobDescription);
    setReport(res);
    setSourceLabel('text');
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Inputs */}
      <form
        onSubmit={handleAnalyzeText}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">1. Your Resume</h2>
          <button
            type="button"
            onClick={handleLoadFromEditor}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-indigo-600 px-3.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-300 dark:hover:bg-indigo-950/50"
          >
            <FileText className="h-4 w-4" /> Check My Editor Resume
          </button>
        </div>

        <div>
          <label
            htmlFor="ats-resume-text"
            className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            Or paste your resume text here
          </label>
          <textarea
            id="ats-resume-text"
            rows={8}
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste the plain text of your resume..."
            className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="ats-jd-text"
            className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            2. Paste Job Description (optional, for keyword match)
          </label>
          <textarea
            id="ats-jd-text"
            rows={5}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the target job description to compare keywords..."
            className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <button
          type="submit"
          disabled={!resumeText.trim()}
          className="min-h-[48px] w-full rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          Analyze Pasted Resume
        </button>
      </form>

      {/* Right: Results */}
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
        {!report ? (
          <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center text-slate-500 dark:text-slate-400">
            <Info className="h-8 w-8 text-indigo-500 mb-2" />
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              100% Free &amp; Private — Runs Locally in Your Browser
            </p>
            <p className="mt-1 max-w-sm text-xs">
              Click <strong>Check My Editor Resume</strong> or paste your resume text on the left to
              get an instant ATS readiness estimate and actionable fixes.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Score Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  ATS Readiness Estimate ({sourceLabel === 'editor' ? 'Editor Resume' : 'Pasted Text'})
                </p>
                <p className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
                  {report.estimatedScore}{' '}
                  <span className="text-base font-medium text-slate-500">/ 100</span>
                </p>
              </div>
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
                {report.wordCount} words
              </span>
            </div>

            {/* Required Estimate Disclaimer */}
            <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              <strong>Note:</strong> {report.disclaimer}
            </p>

            {/* Keyword Analysis */}
            {report.keywordAnalysis && (
              <div className="rounded-xl border border-slate-200 p-3.5 text-xs dark:border-slate-800">
                <p className="font-bold text-slate-900 dark:text-white">
                  Job Description Keyword Match: {report.keywordAnalysis.matchRate}%
                </p>
                {report.keywordAnalysis.matched.length > 0 && (
                  <div className="mt-2">
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                      Matched:{' '}
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">
                      {report.keywordAnalysis.matched.join(', ')}
                    </span>
                  </div>
                )}
                {report.keywordAnalysis.missing.length > 0 && (
                  <div className="mt-1.5">
                    <span className="font-semibold text-rose-700 dark:text-rose-400">
                      Missing:{' '}
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">
                      {report.keywordAnalysis.missing.join(', ')}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Checks List */}
            <ul className="space-y-2.5">
              {report.checks.map((item) => (
                <li
                  key={item.id}
                  className="rounded-xl border border-slate-200 p-3.5 text-xs dark:border-slate-800"
                >
                  <div className="flex items-start gap-2.5">
                    {item.severity === 'critical' && (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    )}
                    {item.severity === 'warning' && (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    )}
                    {item.severity === 'pass' && (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    )}
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{item.title}</p>
                      <p className="mt-0.5 text-slate-600 dark:text-slate-300">{item.detail}</p>
                      <p className="mt-1 text-indigo-700 dark:text-indigo-300">
                        <strong>Fix:</strong> {item.fix}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
