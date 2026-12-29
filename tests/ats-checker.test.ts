import { describe, expect, it } from 'vitest';
import { ATS_DISCLAIMER, analyzeResumeData, analyzeResumeText } from '../src/lib/atsChecker';
import { createEmptyResume, createSampleResume } from '../src/data/defaultResume';

describe('Phase 5: Rule-Based ATS Checker', () => {
  it('scores a complete sample resume high and includes the estimate disclaimer', () => {
    const sample = createSampleResume();
    const report = analyzeResumeData(
      sample,
      'Looking for a Software Engineer with TypeScript, React, Node.js, PostgreSQL, Redis, Docker.'
    );

    expect(report.disclaimer).toBe(ATS_DISCLAIMER);
    expect(report.estimatedScore).toBeGreaterThanOrEqual(80);
    expect(report.keywordAnalysis?.matchRate).toBeGreaterThanOrEqual(75);
  });

  it('flags missing sections, missing contact, and weak verbs with concrete fixes', () => {
    const empty = createEmptyResume();
    empty.experience = [
      {
        id: 'e1',
        role: 'Intern',
        company: 'Acme',
        location: '',
        startDate: '2024',
        endDate: '2024',
        current: false,
        bullets: ['Responsible for testing features', 'Worked on bug fixes'],
      },
    ];

    const report = analyzeResumeData(empty);
    expect(report.estimatedScore).toBeLessThan(60);

    const ids = report.checks.map((c) => c.id);
    expect(ids).toContain('contact-missing');
    expect(ids).toContain('sections-missing');
    expect(ids).toContain('verbs-weak');
    expect(ids).toContain('impact-metrics');

    for (const check of report.checks) {
      expect(check.fix.length).toBeGreaterThan(5);
    }
  });

  it('analyzes pasted plain resume text and detects matched/missing JD keywords', () => {
    const rawResume = `
      Priya Nair
      priya@example.com | +91 98111 22334 | linkedin.com/in/priyanair
      Summary
      QA Engineer with 3 years of experience in manual and automated testing.
      Experience
      - Automated 120+ regression test cases using Playwright and Postman, cutting release bugs by 35%.
      Education
      B.Tech in IT, Pune University
      Skills
      Playwright, Postman, SQL, JIRA, Agile
    `;
    const jd = 'Seeking QA Engineer skilled in Playwright, Selenium, Postman, SQL, Kubernetes.';
    const report = analyzeResumeText(rawResume, jd);

    expect(report.keywordAnalysis?.matched).toContain('playwright');
    expect(report.keywordAnalysis?.matched).toContain('postman');
    expect(report.keywordAnalysis?.missing).toContain('selenium');
    expect(report.keywordAnalysis?.missing).toContain('kubernetes');
  });
});
