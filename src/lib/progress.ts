import { useCallback, useEffect, useState } from 'react';
import type { Lab, Lesson, Milestone, Module, Path } from '../data/curriculum';

/**
 * Learner progress, stored locally per path as a list of completed lesson and lab ids
 * (`lms-progress-<path id>`). A path is an ordered route of steps: each module's lessons, then
 * its lab. "Continue" always resumes at the first step that is not done yet.
 */

export type Step =
  | { kind: 'lesson'; id: string; title: string; href: string; item: Lesson; module: Module; milestone: Milestone }
  | { kind: 'lab'; id: string; title: string; href: string; item: Lab; module: Module; milestone: Milestone };

const key = (pathId: string) => `lms-progress-${pathId}`;
const changeEvent = 'lms-progress-change';

export function readProgress(pathId: string): string[] {
  try {
    return JSON.parse(localStorage.getItem(key(pathId)) || '[]') as string[];
  } catch {
    return [];
  }
}

export function writeProgress(pathId: string, ids: string[]) {
  localStorage.setItem(key(pathId), JSON.stringify([...new Set(ids)]));
  window.dispatchEvent(new window.CustomEvent(changeEvent, { detail: pathId }));
}

/** Where a lab's ticked tasks and acceptance criteria are stored. */
export const labChecksKey = (pathId: string, moduleId: string) => `lms-lab-${pathId}-${moduleId}`;

/** What a reset cleared, so it can be undone. */
export type ProgressSnapshot = { done: string[]; labChecks: Record<string, string | null> };

/**
 * Clears progress for some modules of a path: their lessons, labs and lab checklists. Setup ticks
 * and preferences are kept. Returns a snapshot for `restoreProgress`.
 */
export function resetProgress(pathId: string, modules: Module[]): ProgressSnapshot {
  const done = readProgress(pathId);
  const labChecks: Record<string, string | null> = {};
  for (const module of modules) {
    const checks = labChecksKey(pathId, module.id);
    labChecks[checks] = localStorage.getItem(checks);
    localStorage.removeItem(checks);
  }
  const cleared = new Set(modules.flatMap((module) => [...module.lessons.map((lesson) => lesson.id), module.lab.id]));
  writeProgress(pathId, done.filter((id) => !cleared.has(id)));
  return { done, labChecks };
}

/** Puts back exactly what `resetProgress` cleared. */
export function restoreProgress(pathId: string, snapshot: ProgressSnapshot) {
  for (const [checks, value] of Object.entries(snapshot.labChecks)) {
    if (value === null) localStorage.removeItem(checks);
    else localStorage.setItem(checks, value);
  }
  writeProgress(pathId, snapshot.done);
}

/** Completed ids for a path, kept in sync across components and browser tabs. */
export function useProgress(pathId: string) {
  const [done, setDone] = useState<string[]>(() => readProgress(pathId));

  useEffect(() => {
    const sync = () => setDone(readProgress(pathId));
    sync();
    window.addEventListener(changeEvent, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(changeEvent, sync);
      window.removeEventListener('storage', sync);
    };
  }, [pathId]);

  const set = useCallback(
    (id: string, complete: boolean) => {
      const current = readProgress(pathId);
      writeProgress(pathId, complete ? [...current, id] : current.filter((item) => item !== id));
    },
    [pathId],
  );

  return { done, set };
}

export function stepsOf(path: Path): Step[] {
  return path.milestones.flatMap((milestone) =>
    milestone.modules.flatMap((module): Step[] => [
      ...module.lessons.map((lesson): Step => ({
        kind: 'lesson',
        id: lesson.id,
        title: lesson.title,
        href: `/paths/${path.id}/lessons/${lesson.id}`,
        item: lesson,
        module,
        milestone,
      })),
      {
        kind: 'lab',
        id: module.lab.id,
        title: module.lab.title,
        href: `/paths/${path.id}/labs/${module.id}`,
        item: module.lab,
        module,
        milestone,
      },
    ]),
  );
}

export type PathStatus = 'not-started' | 'in-progress' | 'complete';

export function summarise(path: Path, done: string[]) {
  const steps = stepsOf(path);
  const completed = steps.filter((step) => done.includes(step.id)).length;
  const next = steps.find((step) => !done.includes(step.id));
  const status: PathStatus = completed === 0 ? 'not-started' : next ? 'in-progress' : 'complete';
  return {
    steps,
    completed,
    total: steps.length,
    percentage: steps.length ? Math.round((completed / steps.length) * 100) : 0,
    next,
    status,
  };
}

/** Steps in one module, for the "keep going" route block on lesson and lab pages. */
export const moduleStepsOf = (path: Path, module: Module) => stepsOf(path).filter((step) => step.module.id === module.id);

export const isModuleDone = (module: Module, done: string[]) =>
  module.lessons.every((lesson) => done.includes(lesson.id)) && done.includes(module.lab.id);
