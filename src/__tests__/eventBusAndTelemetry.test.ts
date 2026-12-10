// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { eventBus } from '../utils/eventBus';
import { LocalTelemetry } from '../utils/telemetry';

describe('EventBus & LocalTelemetry', () => {
  const telemetry = new LocalTelemetry();

  beforeEach(() => {
    eventBus.clearAll();
    telemetry.clearMetrics();
  });

  it('dispatches and unsubscribes typed platform events safely', () => {
    const received: number[] = [];
    const unsubscribe = eventBus.on('assessment:submitted', payload => {
      received.push(payload.scorePct);
    });

    eventBus.emit('assessment:submitted', { assessmentId: 'dsa', scorePct: 92 });
    unsubscribe();
    eventBus.emit('assessment:submitted', { assessmentId: 'dsa', scorePct: 80 });

    expect(received).toEqual([92]);
  });

  it('tracks and aggregates privacy-safe local route metrics', () => {
    telemetry.recordRouteVisit('/dashboard');
    telemetry.recordRouteVisit('/dashboard');
    telemetry.recordRouteVisit('/careers');

    const metrics = telemetry.getRouteMetrics();
    expect(metrics.find(m => m.path === '/dashboard')?.visits).toBe(2);
    expect(metrics.find(m => m.path === '/careers')?.visits).toBe(1);
  });
});
