import { describe, it, expect } from 'vitest';
import { ResumeAtsEngine } from '../engines/resumeAtsEngine';

describe('ResumeAtsEngine', () => {
  const engine = new ResumeAtsEngine();

  it('returns zero score and all essential gaps for empty resume text', () => {
    const report = engine.analyzeResume('   ', 'data-analyst');
    expect(report.overallScore).toBe(0);
    expect(report.wordCount).toBe(0);
    expect(report.missingEssentialKeywords).toContain('SQL');
    expect(report.recommendations.length).toBeGreaterThan(0);
  });

  it('scores a tailored quantified resume significantly higher than a weak sparse resume', () => {
    const strongResume = `
      SUMMARY
      Analytical Data Analyst skilled in SQL, Python, Pandas, Advanced Excel, Power BI, and Probability & Statistics.
      SKILLS
      SQL, Data Analytics, Power BI, Advanced Excel, Python, Communication Skills
      EXPERIENCE
      - Built automated Power BI executive dashboards reducing manual reporting hours by 45%.
      - Optimized PostgreSQL window queries across 200k+ records, improving throughput by 3x.
      - Implemented Python ETL scripts and delivered stakeholder presentations.
      PROJECTS
      - Launched E-commerce Churn Analytics forecasting model with 88% precision.
      EDUCATION
      B.Tech in Computer Science, 2024
    `;

    const weakResume = `
      I am a student looking for a job. I like computers and MS Word.
    `;

    const strongReport = engine.analyzeResume(strongResume, 'data-analyst');
    const weakReport = engine.analyzeResume(weakResume, 'data-analyst');

    expect(strongReport.overallScore).toBeGreaterThan(75);
    expect(strongReport.metricsCount).toBeGreaterThanOrEqual(3);
    expect(strongReport.detectedActionVerbs).toContain('built');
    expect(strongReport.detectedSections).toContain('projects');
    expect(strongReport.overallScore).toBeGreaterThan(weakReport.overallScore + 50);
  });
});
