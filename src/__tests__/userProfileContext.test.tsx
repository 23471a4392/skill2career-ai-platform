// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { UserProfileProvider, useProfile } from '../context/UserProfileContext';
import { eventBus } from '../utils/eventBus';

const Harness: React.FC = () => {
  const {
    profile,
    careerMatches,
    toggleCompleteRoadmapTask,
    toggleCompleteProject,
    updateSkill,
  } = useProfile();

  return (
    <div>
      <span data-testid="top-match">{careerMatches[0]?.careerId}</span>
      <span data-testid="streak">{profile.streakDays}</span>
      <span data-testid="skill-count">{profile.skills.length}</span>
      <button type="button" onClick={() => toggleCompleteRoadmapTask('unit-task-1')}>
        Complete Task
      </button>
      <button type="button" onClick={() => toggleCompleteProject('unit-proj-1')}>
        Complete Project
      </button>
      <button type="button" onClick={() => updateSkill('Kubernetes', 'Intermediate', 'Cloud')}>
        Add K8s
      </button>
    </div>
  );
};

describe('UserProfileContext', () => {
  beforeEach(() => {
    localStorage.clear();
    eventBus.clearAll();
  });

  afterEach(() => {
    cleanup();
  });

  it('updates skills and emits roadmap & project completion events', () => {
    const roadmapSpy = vi.fn();
    const projectSpy = vi.fn();
    const unsub1 = eventBus.on('roadmap:completed', roadmapSpy);
    const unsub2 = eventBus.on('project:completed', projectSpy);

    render(
      <UserProfileProvider>
        <Harness />
      </UserProfileProvider>
    );

    const beforeStreak = Number(screen.getByTestId('streak').textContent);
    const beforeSkills = Number(screen.getByTestId('skill-count').textContent);

    fireEvent.click(screen.getByText('Complete Task'));
    expect(Number(screen.getByTestId('streak').textContent)).toBe(beforeStreak + 1);
    expect(roadmapSpy).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Complete Project'));
    expect(projectSpy).toHaveBeenCalledWith({ projectId: 'unit-proj-1' });

    fireEvent.click(screen.getByText('Add K8s'));
    expect(Number(screen.getByTestId('skill-count').textContent)).toBe(beforeSkills + 1);

    unsub1();
    unsub2();
  });
});
