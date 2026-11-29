/** A labelled progress bar. The text says the same as the bar, so it works without colour. */
export function ProgressBar({ completed, total, label = 'Progress' }: { completed: number; total: number; label?: string }) {
  const percentage = total ? Math.round((completed / total) * 100) : 0;
  return (
    <div className="progress">
      <div className="progress__label">
        <span>{label}</span>
        <strong>{completed} of {total} steps · {percentage}%</strong>
      </div>
      <div className="progress__track" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={completed} aria-label={`${label}: ${completed} of ${total} steps complete`}>
        <span style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

/** A small status mark for a step: done, current or to do. */
export function StepMark({ state }: { state: 'done' | 'current' | 'todo' }) {
  return (
    <span className={`step-mark step-mark--${state}`} aria-hidden="true">
      {state === 'done' ? '✓' : ''}
    </span>
  );
}
