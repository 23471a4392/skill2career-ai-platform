import { safeJsonParse } from './security';

const TELEMETRY_KEY = 'skill2career_local_telemetry_v1';

export interface RouteMetric {
  path: string;
  visits: number;
  lastVisitedAt: string;
}

export class LocalTelemetry {
  public recordRouteVisit(path: string): RouteMetric[] {
    const existing = this.getRouteMetrics();
    const idx = existing.findIndex(m => m.path === path);
    const now = new Date().toISOString();

    if (idx >= 0) {
      existing[idx] = { ...existing[idx], visits: existing[idx].visits + 1, lastVisitedAt: now };
    } else {
      existing.push({ path, visits: 1, lastVisitedAt: now });
    }

    const bounded = existing.slice(0, 50);
    try {
      localStorage.setItem(TELEMETRY_KEY, JSON.stringify(bounded));
    } catch {
      // ignore storage errors
    }
    return bounded;
  }

  public getRouteMetrics(): RouteMetric[] {
    try {
      const raw = localStorage.getItem(TELEMETRY_KEY);
      const parsed = safeJsonParse<RouteMetric[]>(raw, []);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  public clearMetrics(): void {
    try {
      localStorage.removeItem(TELEMETRY_KEY);
    } catch {
      // ignore
    }
  }
}

export const localTelemetry = new LocalTelemetry();
