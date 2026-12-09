import { Career, UserProfile } from '../types';
import { CAREERS } from '../data/careers';

export type LocationTier = 'Tier-1 Metro' | 'Tier-2 Hub' | 'Remote Global';

export interface SalaryProjectionInput {
  careerId: string;
  yearsExperience: number;
  locationTier: LocationTier;
  skillReadinessPct: number;
  certificationsCount: number;
}

export interface SalaryYearPoint {
  year: number;
  expectedLPA: number;
  expectedUSD: number;
}

export interface SalaryProjectionResult {
  careerTitle: string;
  minLPA: number;
  medianLPA: number;
  maxLPA: number;
  minUSD: number;
  medianUSD: number;
  maxUSD: number;
  certificationPremiumPct: number;
  locationMultiplier: number;
  trajectory5Year: SalaryYearPoint[];
}

const LOCATION_MULTIPLIERS: Record<LocationTier, number> = {
  'Tier-1 Metro': 1.15,
  'Tier-2 Hub': 0.90,
  'Remote Global': 1.45,
};

const DEMAND_BASE_BONUS: Record<Career['marketDemand'], number> = {
  Moderate: 0.92,
  High: 1.0,
  'Very High': 1.12,
  Explosive: 1.25,
};

export class MarketSalaryEngine {
  /**
   * Parses salary bands from career metadata and projects personalized INR (LPA) and USD ranges.
   */
  public projectCompensation(input: SalaryProjectionInput): SalaryProjectionResult {
    const career = CAREERS.find(c => c.id === input.careerId) || CAREERS[0];
    const [baseMinLPA, baseMaxLPA] = this.parseBand(career.averageSalaryIndia, 5, 14);
    const [baseMinUSD, baseMaxUSD] = this.parseBand(career.averageSalaryUS, 70000, 120000);

    const expYears = Math.max(0, Math.min(20, input.yearsExperience));
    const expMultiplier = 1 + expYears * 0.16;
    const locationMultiplier = LOCATION_MULTIPLIERS[input.locationTier] ?? 1.0;
    const demandMultiplier = DEMAND_BASE_BONUS[career.marketDemand] ?? 1.0;
    const readinessFactor = 0.8 + (Math.min(100, Math.max(0, input.skillReadinessPct)) / 100) * 0.35;
    const certPremiumPct = Math.min(18, Math.max(0, input.certificationsCount) * 6);
    const certMultiplier = 1 + certPremiumPct / 100;

    const totalScale = expMultiplier * locationMultiplier * demandMultiplier * readinessFactor * certMultiplier;

    const minLPA = Number((baseMinLPA * totalScale * 0.88).toFixed(1));
    const maxLPA = Number((baseMaxLPA * totalScale * 1.05).toFixed(1));
    const medianLPA = Number(((minLPA + maxLPA) / 2).toFixed(1));

    const usdScale = expMultiplier * (input.locationTier === 'Remote Global' ? 1.1 : 0.95) * readinessFactor * certMultiplier;
    const minUSD = Math.round((baseMinUSD * usdScale) / 1000) * 1000;
    const maxUSD = Math.round((baseMaxUSD * usdScale) / 1000) * 1000;
    const medianUSD = Math.round(((minUSD + maxUSD) / 2) / 1000) * 1000;

    const trajectory5Year: SalaryYearPoint[] = [];
    for (let yr = 0; yr <= 5; yr++) {
      const compounding = Math.pow(1.13, yr);
      trajectory5Year.push({
        year: new Date().getFullYear() + yr,
        expectedLPA: Number((medianLPA * compounding).toFixed(1)),
        expectedUSD: Math.round((medianUSD * compounding) / 1000) * 1000,
      });
    }

    return {
      careerTitle: career.title,
      minLPA,
      medianLPA,
      maxLPA,
      minUSD,
      medianUSD,
      maxUSD,
      certificationPremiumPct: certPremiumPct,
      locationMultiplier,
      trajectory5Year,
    };
  }

  public projectFromProfile(profile: UserProfile, locationTier: LocationTier = 'Tier-1 Metro', readinessPct: number = 70): SalaryProjectionResult {
    const expMap: Record<UserProfile['experienceLevel'], number> = {
      Student: 0,
      Fresher: 0.5,
      Beginner: 1,
      'Working Professional': 3.5,
      Experienced: 6,
    };
    return this.projectCompensation({
      careerId: profile.targetCareerId || 'data-analyst',
      yearsExperience: expMap[profile.experienceLevel] ?? 1,
      locationTier,
      skillReadinessPct: readinessPct,
      certificationsCount: profile.completedCertIds?.length ?? 0,
    });
  }

  private parseBand(text: string, fallbackMin: number, fallbackMax: number): [number, number] {
    const cleaned = text.replace(/,/g, '');
    const nums = cleaned.match(/\d+(\.\d+)?/g);
    if (!nums || nums.length === 0) return [fallbackMin, fallbackMax];
    const first = parseFloat(nums[0]);
    const second = nums.length > 1 ? parseFloat(nums[1]) : first * 1.6;
    return [first, Math.max(first, second)];
  }
}

export const marketSalaryEngineInstance = new MarketSalaryEngine();
