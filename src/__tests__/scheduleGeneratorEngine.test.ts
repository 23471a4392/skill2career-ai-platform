import { describe, it, expect } from 'vitest';
import { ScheduleGeneratorEngine } from '../engines/scheduleGeneratorEngine';
import { RoadmapEngineService } from '../services/roadmapEngine';
import { DEMO_PROFILES } from '../data/demoProfiles';

describe('ScheduleGeneratorEngine', () => {
  const engine = new ScheduleGeneratorEngine();

  it('allocates study and spaced-repetition blocks across configured days', () => {
    const roadmap = RoadmapEngineService.generatePersonalizedRoadmap(DEMO_PROFILES.student, 'data-analyst');
    const schedule = engine.generateWeeklySchedule(roadmap, 12, ['Mon', 'Wed', 'Fri', 'Sat']);

    expect(schedule.studyDays).toEqual(['Mon', 'Wed', 'Fri', 'Sat']);
    expect(schedule.blocks).toHaveLength(8); // 1 core + 1 review per day
    expect(schedule.totalReviewMinutes).toBeGreaterThan(0);

    const saturdayCore = schedule.blocks.find(b => b.dayOfWeek === 'Sat' && b.sessionType !== 'Spaced Repetition Review');
    expect(saturdayCore?.sessionType).toBe('Hands-On Practice');
  });

  it('generates valid RFC-5545 iCalendar output with VEVENT entries', () => {
    const roadmap = RoadmapEngineService.generatePersonalizedRoadmap(DEMO_PROFILES.student, 'data-analyst');
    const schedule = engine.generateWeeklySchedule(roadmap, 10, ['Mon', 'Thu']);
    const ics = engine.exportToICalendar(schedule, new Date('2026-09-07T10:00:00Z'));

    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('END:VCALENDAR');
    expect(ics.match(/BEGIN:VEVENT/g)?.length).toBe(schedule.blocks.length);
  });
});
