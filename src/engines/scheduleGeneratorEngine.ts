import { PersonalizedRoadmap } from '../types';

export interface StudySessionBlock {
  id: string;
  dayOfWeek: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  sessionType: 'Deep Focus' | 'Hands-On Practice' | 'Spaced Repetition Review';
  topic: string;
  durationMinutes: number;
  weekNumber: number;
}

export interface WeeklyStudySchedule {
  careerTitle: string;
  weeklyTargetHours: number;
  studyDays: StudySessionBlock['dayOfWeek'][];
  blocks: StudySessionBlock[];
  totalReviewMinutes: number;
}

const ALL_DAYS: StudySessionBlock['dayOfWeek'][] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export class ScheduleGeneratorEngine {
  /**
   * Generates a balanced weekly timetable with SM-2 inspired spaced repetition review blocks.
   */
  public generateWeeklySchedule(
    roadmap: PersonalizedRoadmap,
    weeklyHours: number = 10,
    preferredDays: StudySessionBlock['dayOfWeek'][] = ['Mon', 'Tue', 'Thu', 'Fri', 'Sat']
  ): WeeklyStudySchedule {
    const activeDays = preferredDays.length > 0 ? preferredDays : ALL_DAYS.slice(0, 5);
    const totalMinutes = Math.max(120, Math.min(3600, Math.round(weeklyHours * 60)));
    const activeItems = roadmap.items.filter(item => item.status !== 'Completed');
    const sourceItems = activeItems.length > 0 ? activeItems : roadmap.items;

    const blocks: StudySessionBlock[] = [];
    if (sourceItems.length === 0) {
      return {
        careerTitle: roadmap.careerTitle,
        weeklyTargetHours: weeklyHours,
        studyDays: activeDays,
        blocks: [],
        totalReviewMinutes: 0,
      };
    }

    const minutesPerDay = Math.round(totalMinutes / activeDays.length);
    let totalReviewMinutes = 0;

    activeDays.forEach((day, idx) => {
      const item = sourceItems[idx % sourceItems.length];
      const reviewMins = Math.max(15, Math.round(minutesPerDay * 0.2));
      const coreMins = Math.max(30, minutesPerDay - reviewMins);
      const isWeekend = day === 'Sat' || day === 'Sun';

      blocks.push({
        id: `blk-${day}-core-${idx}`,
        dayOfWeek: day,
        sessionType: isWeekend ? 'Hands-On Practice' : 'Deep Focus',
        topic: isWeekend ? item.practiceTask : item.topicTitle,
        durationMinutes: coreMins,
        weekNumber: item.weekNumber,
      });

      blocks.push({
        id: `blk-${day}-rev-${idx}`,
        dayOfWeek: day,
        sessionType: 'Spaced Repetition Review',
        topic: `Active Recall: ${item.skillsCovered.slice(0, 2).join(', ') || item.topicTitle}`,
        durationMinutes: reviewMins,
        weekNumber: item.weekNumber,
      });

      totalReviewMinutes += reviewMins;
    });

    return {
      careerTitle: roadmap.careerTitle,
      weeklyTargetHours: weeklyHours,
      studyDays: activeDays,
      blocks,
      totalReviewMinutes,
    };
  }

  /**
   * Exports a generated schedule into RFC-5545 compliant iCalendar (.ics) format.
   */
  public exportToICalendar(schedule: WeeklyStudySchedule, startDate: Date = new Date()): string {
    const dayIndexMap: Record<StudySessionBlock['dayOfWeek'], number> = {
      Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6,
    };

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Skill2Career//Adaptive Study Scheduler//EN',
      'CALSCALE:GREGORIAN',
    ];

    schedule.blocks.forEach((block, index) => {
      const targetDayIdx = dayIndexMap[block.dayOfWeek];
      const date = new Date(startDate);
      const diff = (targetDayIdx - date.getDay() + 7) % 7;
      date.setDate(date.getDate() + diff);
      date.setHours(19, 0, 0, 0);

      const end = new Date(date.getTime() + block.durationMinutes * 60000);
      lines.push(
        'BEGIN:VEVENT',
        `UID:${block.id}-${index}@skill2career.local`,
        `DTSTAMP:${this.formatIcsDate(new Date())}`,
        `DTSTART:${this.formatIcsDate(date)}`,
        `DTEND:${this.formatIcsDate(end)}`,
        `SUMMARY:[Skill2Career] ${block.sessionType}: ${block.topic.slice(0, 60)}`,
        `DESCRIPTION:Target Career: ${schedule.careerTitle} (Week ${block.weekNumber})`,
        'END:VEVENT'
      );
    });

    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }

  private formatIcsDate(d: Date): string {
    return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  }
}

export const scheduleGeneratorEngineInstance = new ScheduleGeneratorEngine();
