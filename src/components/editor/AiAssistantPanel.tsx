import React, { useState } from 'react';
import { Check, Sparkles, X } from 'lucide-react';
import type { AiActionMode, AiSummaryResponse } from '../../types/ai';
import type { ResumeData } from '../../types/resume';
import { grantAiConsent, hasAiConsent, requestAiSuggestion } from '../../lib/aiClient';

interface AiAssistantPanelProps {
  area: 'summary' | 'skills';
  data: ResumeData;
  onAcceptSummary?: (nextSummary: string) => void;
  onAddSkills?: (skillsToAdd: string[]) => void;
}

export const AiAssistantPanel: React.FC<AiAssistantPanelProps> = ({
  area,
  data,
  onAcceptSummary,
  onAddSkills,
}) => {
  const [showConsent, setShowConsent] = useState(false);
  const [pendingMode, setPendingMode] = useState<AiActionMode | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [showJdInput, setShowJdInput] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AiSummaryResponse | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const runAi = async (mode: AiActionMode) => {
    if (!hasAiConsent()) {
      setPendingMode(mode);
      setShowConsent(true);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await requestAiSuggestion(data, mode, jobDescription, answers);
      setResult(res);
      setSelectedSkills(res.suggested_skills ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'AI request failed. You can continue editing manually.');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmConsent = () => {
    grantAiConsent();
    setShowConsent(false);
    if (pendingMode) {
      const mode = pendingMode;
      setPendingMode(null);
      void runAi(mode);
    }
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  return (
    <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900/70 dark:bg-indigo-950/30">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-indigo-900 dark:text-indigo-200">
          <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          <span>{area === 'summary' ? 'AI Summary Agent' : 'AI Skill Suggestions'}</span>
        </div>
        <button
          type="button"
          onClick={() => setShowJdInput((v) => !v)}
          className="text-xs font-semibold text-indigo-700 underline hover:text-indigo-900 dark:text-indigo-300"
        >
          {showJdInput ? 'Hide Job Description' : '+ Add Job Description (optional)'}
        </button>
      </div>

      {showJdInput && (
        <div className="mt-3">
          <label htmlFor={`jd-${area}`} className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Paste Job Description (max 3,000 chars)
          </label>
          <textarea
            id={`jd-${area}`}
            rows={3}
            maxLength={3000}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste target job description to align keywords..."
            className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-3 flex flex-wrap gap-2">
        {area === 'summary' ? (
          <>
            {(
              [
                ['fix-grammar', 'Fix grammar'],
                ['improve-summary', 'Improve summary'],
                ['write-from-details', 'Write from my details'],
                ['tailor-jd', 'Tailor to job description'],
              ] as Array<[AiActionMode, string]>
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                disabled={loading}
                onClick={() => {
                  if (mode === 'tailor-jd' && !jobDescription.trim()) {
                    setShowJdInput(true);
                    setError('Paste a job description above, then click "Tailor to job description" again.');
                    return;
                  }
                  void runAi(mode);
                }}
                className="min-h-[40px] rounded-lg border border-indigo-300 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 disabled:opacity-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300 dark:hover:bg-indigo-900/50"
              >
                {loading ? 'Working...' : label}
              </button>
            ))}
          </>
        ) : (
          <button
            type="button"
            disabled={loading}
            onClick={() => void runAi('suggest-skills')}
            className="min-h-[44px] rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? 'Analyzing...' : 'Suggest Skills from Resume & JD'}
          </button>
        )}
      </div>

      {/* Consent Prompt */}
      {showConsent && (
        <div
          role="dialog"
          aria-label="AI Privacy Consent"
          className="mt-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-100"
        >
          <p className="font-semibold">Privacy Notice Before AI Processing</p>
          <p className="mt-1">
            We strip your <strong>name, email, phone, address, and profile links</strong> before
            sending resume details to our AI proxy. Review and click Accept before any change is
            applied.
          </p>
          <div className="mt-2.5 flex gap-2">
            <button
              type="button"
              onClick={handleConfirmConsent}
              className="min-h-[36px] rounded-md bg-indigo-600 px-3 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              I Consent, Continue
            </button>
            <button
              type="button"
              onClick={() => {
                setShowConsent(false);
                setPendingMode(null);
              }}
              className="min-h-[36px] rounded-md border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-3 text-xs font-medium text-rose-700 dark:text-rose-400">
          {error}
        </p>
      )}

      {/* Results */}
      {result && (
        <div className="mt-4 space-y-3 rounded-lg border border-slate-200 bg-white p-3 text-xs dark:border-slate-800 dark:bg-slate-900">
          {result.source === 'local-fallback' && (
            <p className="rounded bg-slate-100 px-2.5 py-1.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              Running in <strong>fact-only local mode</strong> (no external AI Worker URL configured).
            </p>
          )}

          {area === 'summary' && !result.summary && (
            <p className="text-slate-600 dark:text-slate-300">
              No summary draft could be generated yet. Add a target role, summary text, or click{' '}
              <strong>Write from my details</strong> after filling in your Experience or Skills.
            </p>
          )}

          {area === 'summary' && result.summary && (
            <div className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950">
                  <p className="mb-1 font-bold text-slate-500">Current Summary</p>
                  <p className="whitespace-pre-line text-slate-700 dark:text-slate-300">
                    {data.summary.trim() || '(Empty)'}
                  </p>
                </div>
                <div className="rounded-lg border border-emerald-300 bg-emerald-50/50 p-2.5 dark:border-emerald-800 dark:bg-emerald-950/30">
                  <p className="mb-1 font-bold text-emerald-700 dark:text-emerald-300">
                    Suggested Summary
                  </p>
                  <p className="whitespace-pre-line text-slate-900 dark:text-slate-100">
                    {result.summary}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onAcceptSummary?.(result.summary);
                    setResult(null);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <Check className="h-3.5 w-3.5" /> Accept Summary
                </button>
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <X className="h-3.5 w-3.5" /> Dismiss
                </button>
              </div>
            </div>
          )}

          {area === 'skills' && (
            <div className="space-y-2.5">
              {result.suggested_skills && result.suggested_skills.length > 0 ? (
                <>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    Supported skills found in your resume (click to toggle):
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {result.suggested_skills.map((skill) => {
                      const active = selectedSkills.includes(skill);
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => toggleSkill(skill)}
                          className={`min-h-[34px] rounded-full px-3 text-xs font-medium transition ${
                            active
                              ? 'bg-indigo-600 text-white'
                              : 'border border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {active ? `✓ ${skill}` : `+ ${skill}`}
                        </button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    disabled={selectedSkills.length === 0}
                    onClick={() => {
                      onAddSkills?.(selectedSkills);
                      setResult(null);
                    }}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                  >
                    <Check className="h-3.5 w-3.5" /> Add {selectedSkills.length} Selected Skills
                  </button>
                </>
              ) : (
                <p className="text-slate-600 dark:text-slate-300">
                  Your Skills section already includes the tools detected in your Experience &amp; Projects.
                </p>
              )}
            </div>
          )}

          {result.questions.length > 0 && area === 'summary' && (
            <div className="border-t border-slate-200 pt-2.5 dark:border-slate-800">
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                Missing facts that could strengthen your summary:
              </p>
              <div className="mt-2 space-y-2">
                {result.questions.slice(0, 3).map((q, idx) => (
                  <div key={idx}>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-300">
                      {q}
                    </label>
                    <input
                      type="text"
                      value={answers[q] ?? ''}
                      onChange={(e) => setAnswers((prev) => ({ ...prev, [q]: e.target.value }))}
                      placeholder="Your answer (optional)"
                      className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => void runAi('write-from-details')}
                  className="min-h-[36px] rounded-md bg-slate-900 px-3 text-xs font-semibold text-white dark:bg-slate-100 dark:text-slate-900"
                >
                  Regenerate with Answers
                </button>
              </div>
            </div>
          )}

          {result.unsupported_keywords.length > 0 && (
            <div className="rounded border border-amber-200 bg-amber-50 p-2 text-[11px] text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              <strong>Job Description keywords not found in your data:</strong>{' '}
              {result.unsupported_keywords.join(', ')}. Add these only if you actually have experience with them.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
