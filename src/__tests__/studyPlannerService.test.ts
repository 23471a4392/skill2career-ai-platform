// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { StudyPlannerService } from '../services/studyPlannerService';

describe('StudyPlannerService', () => {
  const service = new StudyPlannerService();

  beforeEach(() => {
    service.clearAll();
  });

  it('adds, toggles, and deletes study tasks persistently', () => {
    const task = service.addTask('Practice SQL Window Functions', 'Wed', 60);
    expect(task.completed).toBe(false);
    expect(service.getTasks()).toHaveLength(1);

    const toggled = service.toggleTask(task.id);
    expect(toggled[0].completed).toBe(true);

    const remaining = service.removeTask(task.id);
    expect(remaining).toHaveLength(0);
  });

  it('saves and retrieves sanitized Markdown study notes by entity key', () => {
    service.saveNote('data-analyst', 'Focus on DAX measures <script>alert(1)</script> and Joins');
    const saved = service.getNote('data-analyst');
    expect(saved).toContain('DAX measures');
    expect(saved).not.toContain('<script>');
  });
});
