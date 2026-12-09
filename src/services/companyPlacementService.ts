import { ALL_COMPANY_GUIDES } from '../data/companyGuides/companyGuidesRegistry';
import type { CompanyHiringGuide } from '../data/companyGuides/faangCompanyGuides';
import { UserProfile } from '../types';
import { ReadinessEngineService } from './readinessEngine';

export interface CompanyReadinessMatch {
  category: string;
  categoryTitle: string;
  company: CompanyHiringGuide;
  readinessFitPct: number;
  fitLabel: 'Strong Contender' | 'Prepare 2-4 Weeks' | 'Foundation Needed';
  recommendedRoundFocus: string[];
}

export class CompanyPlacementService {
  /**
   * Lists companies filtered by category and hiring location, ranked against the user's readiness score.
   */
  public findMatchingCompanies(
    profile: UserProfile,
    categoryFilter?: string,
    locationFilter?: string
  ): CompanyReadinessMatch[] {
    const readiness = ReadinessEngineService.calculateJobReadiness(profile);
    const matches: CompanyReadinessMatch[] = [];

    for (const group of ALL_COMPANY_GUIDES) {
      if (categoryFilter && categoryFilter !== 'all' && group.category !== categoryFilter) {
        continue;
      }

      for (const company of group.companies) {
        if (
          locationFilter &&
          locationFilter !== 'All' &&
          !company.hiringLocations.some(loc => loc.toLowerCase().includes(locationFilter.toLowerCase()))
        ) {
          continue;
        }

        const tierPenalty = group.category === 'faang' || group.category === 'fintech' ? 8 : 0;
        const readinessFitPct = Math.min(98, Math.max(18, readiness.overallPercentage - tierPenalty));

        const fitLabel: CompanyReadinessMatch['fitLabel'] =
          readinessFitPct >= 75
            ? 'Strong Contender'
            : readinessFitPct >= 50
              ? 'Prepare 2-4 Weeks'
              : 'Foundation Needed';

        const recommendedRoundFocus = company.interviewRounds
          .flatMap(r => r.focusAreas)
          .slice(0, 5);

        matches.push({
          category: group.category,
          categoryTitle: group.title,
          company,
          readinessFitPct,
          fitLabel,
          recommendedRoundFocus,
        });
      }
    }

    return matches.sort((a, b) => b.readinessFitPct - a.readinessFitPct);
  }

  public getCategories(): { category: string; title: string; count: number }[] {
    return ALL_COMPANY_GUIDES.map(g => ({
      category: g.category,
      title: g.title,
      count: g.companies.length,
    }));
  }
}

export const companyPlacementServiceInstance = new CompanyPlacementService();
