import { safeJsonParse, sanitizeTextInput } from '../utils/security';

const STUDY_TASKS_KEY = 'skill2career_study_tasks_v1';
const STUDY_NOTES_KEY = 'skill2career_study_notes_v1';

export interface StudyTask {
  id: string;
  title: string;
  dayOfWeek: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  estimatedMinutes: number;
  completed: boolean;
  createdAt: string;
}

export interface StudyNote {
  id: string;
  entityKey: string; // e.g. careerId or roadmap itemId
  content: string;
  updatedAt: string;
}

export class StudyPlannerService {
  public getTasks(): StudyTask[] {
    try {
      const raw = localStorage.getItem(STUDY_TASKS_KEY);
      const parsed = safeJsonParse<StudyTask[]>(raw, []);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  public addTask(
    title: string,
    dayOfWeek: StudyTask['dayOfWeek'] = 'Mon',
    estimatedMinutes: number = 45
  ): StudyTask {
    const cleanTitle = sanitizeTextInput(title, 180);
    const task: StudyTask = {
      id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: cleanTitle || 'Focused Study Session',
      dayOfWeek,
      estimatedMinutes: Math.max(10, Math.min(480, estimatedMinutes)),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    const updated = [task, ...this.getTasks()];
    this.saveTasks(updated);
    return task;
  }

  public toggleTask(taskId: string): StudyTask[] {
    const updated = this.getTasks().map(t => (t.id === taskId ? { ...t, completed: !t.completed } : t));
    this.saveTasks(updated);
    return updated;
  }

  public removeTask(taskId: string): StudyTask[] {
    const updated = this.getTasks().filter(t => t.id !== taskId);
    this.saveTasks(updated);
    return updated;
  }

  public saveNote(entityKey: string, content: string): StudyNote {
    const cleanKey = sanitizeTextInput(entityKey, 80);
    const cleanContent = sanitizeTextInput(content, 4000);
    const notes = this.getAllNotes().filter(n => n.entityKey !== cleanKey);
    const note: StudyNote = {
      id: `note-${cleanKey}`,
      entityKey: cleanKey,
      content: cleanContent,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STUDY_NOTES_KEY, JSON.stringify([note, ...notes]));
    } catch {
      // ignore
    }
    return note;
  }

  public getNote(entityKey: string): string {
    return this.getAllNotes().find(n => n.entityKey === entityKey)?.content || '';
  }

  public getAllNotes(): StudyNote[] {
    try {
      const raw = localStorage.getItem(STUDY_NOTES_KEY);
      const parsed = safeJsonParse<StudyNote[]>(raw, []);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  public clearAll(): void {
    try {
      localStorage.removeItem(STUDY_TASKS_KEY);
      localStorage.removeItem(STUDY_NOTES_KEY);
    } catch {
      // ignore
    }
  }

  private saveTasks(tasks: StudyTask[]): void {
    try {
      localStorage.setItem(STUDY_TASKS_KEY, JSON.stringify(tasks));
    } catch {
      // ignore
    }
  }
}

export const studyPlannerServiceInstance = new StudyPlannerService();
