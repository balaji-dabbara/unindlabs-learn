import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { Module } from '../data/curriculum';
import { resetProgress, restoreProgress, type ProgressSnapshot } from '../lib/progress';
import { plural } from '../lib/text';

/**
 * "Reset progress" for a milestone or a whole path. Asks for confirmation first, then offers Undo,
 * because progress is stored only in this browser and cannot be recovered otherwise.
 */
export function ResetProgress({ pathId, modules, scope, done }: { pathId: string; modules: Module[]; scope: string; done: string[] }) {
  const [confirming, setConfirming] = useState(false);
  const [snapshot, setSnapshot] = useState<ProgressSnapshot | null>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  const ids = modules.flatMap((module) => [...module.lessons.map((lesson) => lesson.id), module.lab.id]);
  const completed = ids.filter((id) => done.includes(id)).length;

  useEffect(() => {
    if (confirming) cancelRef.current?.focus();
  }, [confirming]);

  const cancel = () => {
    setConfirming(false);
    requestAnimationFrame(() => openRef.current?.focus());
  };
  const reset = () => {
    setSnapshot(resetProgress(pathId, modules));
    setConfirming(false);
  };
  const undo = () => {
    if (snapshot) restoreProgress(pathId, snapshot);
    setSnapshot(null);
  };
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') cancel();
  };

  if (snapshot) {
    return (
      <div className="reset-progress reset-progress--done" role="status">
        <span>Progress for {scope} has been reset.</span>
        <button type="button" onClick={undo}>Undo</button>
      </div>
    );
  }
  if (!confirming) {
    // Always shown so learners know the option exists; disabled until something is complete.
    return (
      <div className="reset-progress">
        <button
          ref={openRef}
          type="button"
          className="reset-progress__open"
          onClick={() => setConfirming(true)}
          disabled={completed === 0}
          title={completed === 0 ? 'Nothing to reset yet: complete a lesson or lab first' : undefined}
        >
          <span aria-hidden="true">↺</span> Reset progress<span className="visually-hidden"> for {scope}</span>
        </button>
      </div>
    );
  }
  return (
    <div className="reset-progress reset-progress--confirm" role="group" aria-label={`Reset progress for ${scope}`} onKeyDown={onKey}>
      <p>
        <strong>Reset {scope}?</strong> This marks {plural(completed, 'completed step')} as not done and clears the lab checklists in it, on this device.
        Your setup ticks are kept.
      </p>
      <div className="reset-progress__actions">
        <button type="button" className="reset-progress__confirm" onClick={reset}>Yes, reset</button>
        <button ref={cancelRef} type="button" onClick={cancel}>Cancel</button>
      </div>
    </div>
  );
}
