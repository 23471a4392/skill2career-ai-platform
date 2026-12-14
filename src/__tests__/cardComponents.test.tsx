// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ProjectCard } from '../components/projects/ProjectCard';
import { ResourceCard } from '../components/resources/ResourceCard';
import { RoadmapItemCard } from '../components/roadmap/RoadmapItemCard';
import { QuestionCard } from '../components/interview/QuestionCard';
import { RECOMMENDED_PROJECTS } from '../data/projects';
import { LEARNING_RESOURCES } from '../data/resources';
import { INTERVIEW_QUESTIONS } from '../data/interviewQuestions';
import { RoadmapItem } from '../types';

describe('Domain Card Components Suite', () => {
  afterEach(() => {
    cleanup();
  });

  it('triggers callbacks in ProjectCard', () => {
    const project = RECOMMENDED_PROJECTS[0];
    const onToggleComplete = vi.fn();
    const onViewDetails = vi.fn();

    render(
      <ProjectCard
        project={project}
        isCompleted={false}
        onToggleComplete={onToggleComplete}
        onViewDetails={onViewDetails}
      />
    );

    expect(screen.getByText(project.title)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /View Guide & Milestones/i }));
    expect(onViewDetails).toHaveBeenCalledWith(project);

    fireEvent.click(screen.getByRole('button', { name: /Mark Complete/i }));
    expect(onToggleComplete).toHaveBeenCalledWith(project.id);
  });

  it('triggers preview and save actions in ResourceCard', () => {
    const resource = LEARNING_RESOURCES[0];
    const onPreview = vi.fn();
    const onSaveToggle = vi.fn();

    render(
      <ResourceCard
        resource={resource}
        onPreview={onPreview}
        onSaveToggle={onSaveToggle}
        isSaved={false}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Watch Tutorial/i }));
    expect(onPreview).toHaveBeenCalledWith(resource);

    const saveBtn = screen.getByRole('button', { name: /Save/i });
    fireEvent.click(saveBtn);
    expect(onSaveToggle).toHaveBeenCalledWith(resource.id);
  });

  it('triggers completion and notes callbacks in RoadmapItemCard', () => {
    const item: RoadmapItem = {
      id: 'rm-card-1',
      weekNumber: 2,
      phaseTitle: 'Foundations',
      topicTitle: 'PostgreSQL Joins & Aggregations',
      description: 'Practice analytical SQL queries with GROUP BY and window functions.',
      skillsCovered: ['SQL', 'PostgreSQL'],
      estimatedHours: 8,
      difficulty: 'Intermediate',
      status: 'Not Started',
      prerequisites: ['Basic SQL'],
      suggestedResourceIds: [LEARNING_RESOURCES[0].id],
      practiceTask: 'Write 10 cohort retention SQL queries.',
      userNotes: '',
    };
    const onToggleComplete = vi.fn();
    const onEditNote = vi.fn();

    render(
      <MemoryRouter>
        <RoadmapItemCard
          item={item}
          onToggleComplete={onToggleComplete}
          onEditNote={onEditNote}
        />
      </MemoryRouter>
    );

    expect(screen.getByText('Week 2')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Mark Done/i }));
    expect(onToggleComplete).toHaveBeenCalledWith('rm-card-1');

    fireEvent.click(screen.getByRole('button', { name: /Add Milestone Note/i }));
    expect(onEditNote).toHaveBeenCalledWith(item);
  });

  it('toggles answer visibility and mastered status in QuestionCard', () => {
    const question = INTERVIEW_QUESTIONS[0];
    const onToggleComplete = vi.fn();

    render(
      <QuestionCard
        question={question}
        isCompleted={false}
        onToggleComplete={onToggleComplete}
      />
    );

    expect(screen.queryByText('Key Summary:')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Reveal Answer/i }));
    expect(screen.getByText('Key Summary:')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Mark Practiced/i }));
    expect(onToggleComplete).toHaveBeenCalledWith(question.id);
  });
});
