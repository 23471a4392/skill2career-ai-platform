import { CareerMatchScore, JobReadinessBreakdown, SkillGapAnalysis, UserProfile } from '../types';
import { escapeHtml } from '../utils/security';

export interface DossierBundle {
  profile: UserProfile;
  targetCareer: CareerMatchScore;
  skillGap: SkillGapAnalysis;
  readiness: JobReadinessBreakdown;
}

export class ReportExportService {
  /**
   * Exports a user's career dossier into clean Markdown format for sharing or portfolio notes.
   */
  public generateMarkdownReport(bundle: DossierBundle): string {
    const { profile, targetCareer, skillGap, readiness } = bundle;
    const lines: string[] = [
      `# Skill2Career — Personalized Career Dossier`,
      ``,
      `**Candidate**: ${profile.fullName}`,
      `**Qualification**: ${profile.highestQualification} (${profile.degreeName || 'General'})`,
      `**Preferred Language**: ${profile.preferredLanguage}`,
      `**Target Career**: ${targetCareer.careerTitle} (${targetCareer.matchPercentage}% Match)`,
      `**Job Readiness**: ${readiness.overallPercentage}% (${readiness.readinessTier})`,
      ``,
      `## Readiness Breakdown`,
      `- Skills Mastery: ${readiness.skillsScore}%`,
      `- Roadmap Progress: ${readiness.roadmapScore}%`,
      `- Portfolio Projects: ${readiness.projectsScore}%`,
      `- Certifications: ${readiness.certificationsScore}%`,
      `- Interview Prep: ${readiness.interviewScore}%`,
      ``,
      `## Why This Career Fits`,
      `${targetCareer.explanation.primaryReason}`,
      ``,
      `## Skill Gap Summary`,
      `- **Strong Skills (${skillGap.strongSkills.length})**: ${skillGap.strongSkills.map(s => s.name).join(', ') || 'None yet'}`,
      `- **Developing Skills (${skillGap.developingSkills.length})**: ${skillGap.developingSkills.map(s => s.name).join(', ') || 'None'}`,
      `- **Missing Skills (${skillGap.missingSkills.length})**: ${skillGap.missingSkills.map(s => s.name).join(', ') || 'None'}`,
      ``,
      `## Next Recommended Advice`,
      `${readiness.nextMilestoneAdvice}`,
    ];
    return lines.join('\n');
  }

  /**
   * Generates XSS-safe printable HTML dossier markup.
   */
  public generateHtmlReport(bundle: DossierBundle): string {
    const { profile, targetCareer, skillGap, readiness } = bundle;
    return [
      '<!DOCTYPE html>',
      '<html lang="en"><head><meta charset="utf-8">',
      `<title>Skill2Career Dossier - ${escapeHtml(profile.fullName)}</title>`,
      '<style>body{font-family:system-ui,sans-serif;max-width:820px;margin:2rem auto;color:#0f172a;line-height:1.5}h1{color:#6d28d9}.card{border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin-bottom:16px}</style>',
      '</head><body>',
      `<h1>Skill2Career — Career Readiness Report</h1>`,
      `<div class="card"><strong>${escapeHtml(profile.fullName)}</strong> | ${escapeHtml(profile.highestQualification)} | Target: <strong>${escapeHtml(targetCareer.careerTitle)}</strong></div>`,
      `<div class="card"><h2>Job Readiness: ${readiness.overallPercentage}% (${escapeHtml(readiness.readinessTier)})</h2><p>${escapeHtml(readiness.nextMilestoneAdvice)}</p></div>`,
      `<div class="card"><h3>Missing Crucial Skills</h3><ul>${skillGap.missingSkills.map(m => `<li>${escapeHtml(m.name)} (${escapeHtml(m.importance)})</li>`).join('')}</ul></div>`,
      '</body></html>',
    ].join('\n');
  }

  /**
   * Generates CSV export of skill gaps for spreadsheet analysis.
   */
  public generateSkillGapCsv(skillGap: SkillGapAnalysis): string {
    const rows: string[] = ['Skill,Status,Current Proficiency,Required Proficiency'];
    skillGap.strongSkills.forEach(s => rows.push(`"${s.name}",Strong,${s.userProficiency},${s.requiredProficiency}`));
    skillGap.developingSkills.forEach(s => rows.push(`"${s.name}",Developing,${s.userProficiency},${s.requiredProficiency}`));
    skillGap.missingSkills.forEach(s => rows.push(`"${s.name}",Missing,Never Used,${s.requiredProficiency}`));
    return rows.join('\n');
  }
}

export const reportExportServiceInstance = new ReportExportService();
