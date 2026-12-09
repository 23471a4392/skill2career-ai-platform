import { describe, it, expect } from 'vitest';
import { ReportExportService } from '../services/reportExportService';
import { DEMO_PROFILES } from '../data/demoProfiles';
import { CareerEngineService } from '../services/careerEngine';
import { SkillGapEngineService } from '../services/skillGapEngine';
import { ReadinessEngineService } from '../services/readinessEngine';

describe('ReportExportService', () => {
  const exporter = new ReportExportService();

  it('generates Markdown, escaped HTML, and CSV reports cleanly', () => {
    const profile = { ...DEMO_PROFILES.student, fullName: 'Aarav <Script>' };
    const targetCareer = CareerEngineService.calculateAllMatches(profile)[0];
    const skillGap = SkillGapEngineService.analyzeSkillGap(profile, targetCareer.careerId);
    const readiness = ReadinessEngineService.calculateJobReadiness(profile, targetCareer.careerId);

    const md = exporter.generateMarkdownReport({ profile, targetCareer, skillGap, readiness });
    expect(md).toContain('# Skill2Career');
    expect(md).toContain(targetCareer.careerTitle);

    const html = exporter.generateHtmlReport({ profile, targetCareer, skillGap, readiness });
    expect(html).not.toContain('<Script>');
    expect(html).toContain('&lt;Script&gt;');

    const csv = exporter.generateSkillGapCsv(skillGap);
    expect(csv.startsWith('Skill,Status,Current Proficiency,Required Proficiency')).toBe(true);
  });
});
