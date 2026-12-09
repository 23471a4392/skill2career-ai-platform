import React, { useState, useMemo } from 'react';
import { Calendar, Clock, CheckCircle2, Trash2, Download, Timer, Play, Pause, RotateCcw, Plus } from 'lucide-react';
import { useProfile } from '../context/UserProfileContext';
import { RoadmapEngineService } from '../services/roadmapEngine';
import { ScheduleGeneratorEngine, StudySessionBlock } from '../engines/scheduleGeneratorEngine';
import { StudyPlannerService, StudyTask } from '../services/studyPlannerService';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

const scheduleEngine = new ScheduleGeneratorEngine();
const plannerService = new StudyPlannerService();
const ALL_DAYS: StudyTask['dayOfWeek'][] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const StudyPlannerPage: React.FC = () => {
  const { profile } = useProfile();
  const [weeklyHours, setWeeklyHours] = useState<number>(12);
  const [selectedDays, setSelectedDays] = useState<StudySessionBlock['dayOfWeek'][]>(['Mon', 'Tue', 'Thu', 'Fri', 'Sat']);
  const [tasks, setTasks] = useState<StudyTask[]>(() => plannerService.getTasks());
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDay, setNewTaskDay] = useState<StudyTask['dayOfWeek']>('Mon');
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  React.useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const roadmap = useMemo(
    () => RoadmapEngineService.generatePersonalizedRoadmap(profile, profile.targetCareerId),
    [profile]
  );

  const schedule = useMemo(
    () => scheduleEngine.generateWeeklySchedule(roadmap, weeklyHours, selectedDays),
    [roadmap, weeklyHours, selectedDays]
  );

  const toggleDay = (day: StudySessionBlock['dayOfWeek']) => {
    setSelectedDays(prev =>
      prev.includes(day) ? (prev.length > 1 ? prev.filter(d => d !== day) : prev) : [...prev, day]
    );
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    plannerService.addTask(newTaskTitle.trim(), newTaskDay, 45);
    setTasks(plannerService.getTasks());
    setNewTaskTitle('');
  };

  const handleToggleTask = (taskId: string) => {
    setTasks(plannerService.toggleTask(taskId));
  };

  const handleRemoveTask = (taskId: string) => {
    setTasks(plannerService.removeTask(taskId));
  };

  const handleDownloadIcs = () => {
    const ics = scheduleEngine.exportToICalendar(schedule);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `skill2career-schedule-${roadmap.careerId}.ics`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 relative z-10">
      <Breadcrumbs items={[{ label: 'Learning' }, { label: 'Study Planner & Focus Timer' }]} />

      <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            <Calendar className="w-4 h-4" />
            <span>Spaced Repetition Scheduler</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Adaptive Study Planner & Focus Timer
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Plan weekly learning blocks for {roadmap.careerTitle}, track personal tasks, and export directly to Google/Outlook Calendar.
          </p>
        </div>

        <Button variant="primary" size="sm" onClick={handleDownloadIcs} leftIcon={<Download className="w-4 h-4" />}>
          Export .ICS Calendar
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Schedule Controls + Timetable */}
        <div className="lg:col-span-8 space-y-6">
          <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 flex-1">
                <div className="flex justify-between text-xs">
                  <label htmlFor="weekly-hrs" className="font-bold text-slate-700 dark:text-slate-300">
                    Weekly Commitment
                  </label>
                  <span className="font-black text-purple-600 dark:text-purple-400">{weeklyHours} hrs/week</span>
                </div>
                <input
                  id="weekly-hrs"
                  type="range"
                  min={4}
                  max={35}
                  value={weeklyHours}
                  onChange={e => setWeeklyHours(Number(e.target.value))}
                  className="w-full accent-purple-600"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {ALL_DAYS.map(day => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(day)}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition ${
                      selectedDays.includes(day)
                        ? 'bg-purple-600 text-white border-purple-500'
                        : 'dark:bg-slate-950 bg-slate-50 text-slate-600 dark:text-slate-400 dark:border-slate-800 border-slate-200'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {schedule.blocks.map(block => (
                <div
                  key={block.id}
                  className="p-3.5 rounded-2xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <Badge
                      variant={
                        block.sessionType === 'Spaced Repetition Review'
                          ? 'amber'
                          : block.sessionType === 'Hands-On Practice'
                            ? 'emerald'
                            : 'purple'
                      }
                      size="sm"
                    >
                      {block.dayOfWeek} • {block.sessionType}
                    </Badge>
                    <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {block.durationMinutes}m
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-2">{block.topic}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Pomodoro Timer + Personal Study Checklist */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md text-center space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-500">
              <Timer className="w-4 h-4" />
              <span>Pomodoro Deep Focus</span>
            </div>
            <div className="text-4xl font-black tracking-tight text-slate-900 dark:text-white font-mono">
              {mins}:{secs}
            </div>
            <div className="flex items-center justify-center gap-2">
              <Button
                variant={timerRunning ? 'secondary' : 'primary'}
                size="sm"
                onClick={() => setTimerRunning(r => !r)}
                leftIcon={timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              >
                {timerRunning ? 'Pause' : 'Start Focus'}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(25 * 60);
                }}
                leftIcon={<RotateCcw className="w-4 h-4" />}
              >
                Reset
              </Button>
            </div>
          </div>

          <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-4">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Custom Study Tasks ({tasks.length})</h2>
            <form onSubmit={handleAddTask} className="space-y-2">
              <input
                type="text"
                value={newTaskTitle}
                onChange={e => setNewTaskTitle(e.target.value)}
                placeholder="Add a study task..."
                aria-label="New study task title"
                className="w-full px-3 py-2 rounded-xl text-xs dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-300"
              />
              <div className="flex items-center gap-2">
                <select
                  aria-label="Study task day"
                  value={newTaskDay}
                  onChange={e => setNewTaskDay(e.target.value as StudyTask['dayOfWeek'])}
                  className="px-2.5 py-1.5 rounded-xl text-xs dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-300"
                >
                  {ALL_DAYS.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                <Button type="submit" size="sm" variant="primary" className="flex-1" leftIcon={<Plus className="w-3.5 h-3.5" />}>
                  Add Task
                </Button>
              </div>
            </form>

            <div className="space-y-2 max-h-60 overflow-y-auto">
              {tasks.map(t => (
                <div
                  key={t.id}
                  className="p-2.5 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 flex items-center justify-between gap-2"
                >
                  <button
                    type="button"
                    onClick={() => handleToggleTask(t.id)}
                    className="flex items-center gap-2 text-left min-w-0 flex-1"
                  >
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${t.completed ? 'text-emerald-500' : 'text-slate-400'}`}
                    />
                    <span className={`text-xs truncate ${t.completed ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-100 font-medium'}`}>
                      [{t.dayOfWeek}] {t.title}
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${t.title}`}
                    onClick={() => handleRemoveTask(t.id)}
                    className="p-1 text-slate-400 hover:text-rose-500"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
