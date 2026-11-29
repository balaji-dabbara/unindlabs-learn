import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Header } from '../components/Header';
import { ModuleNav, RouteBlock, Toc } from '../components/Route';
import { submissionLabels, type Path } from '../data/curriculum';
import { labChecksKey, stepsOf, useProgress } from '../lib/progress';
import { formatMinutes, rich } from '../lib/text';

function readChecks(key: string) {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]') as string[];
  } catch {
    return [];
  }
}

export function LabPage({ path }: { path: Path }) {
  const { moduleId } = useParams();
  const { done, set } = useProgress(path.id);
  const checksKey = labChecksKey(path.id, moduleId ?? '');
  const [checks, setChecks] = useState(() => readChecks(checksKey));
  const step = stepsOf(path).find((item) => item.kind === 'lab' && item.module.id === moduleId);

  useEffect(() => setChecks(readChecks(checksKey)), [checksKey]);

  if (!step || step.kind !== 'lab') return <Navigate to={`/paths/${path.id}`} replace />;

  const { item: lab, module, milestone } = step;
  const milestoneNumber = path.milestones.indexOf(milestone) + 1;
  const complete = done.includes(lab.id);
  const lessonsLeft = module.lessons.filter((lesson) => !done.includes(lesson.id));
  const itemKeys = [...lab.tasks.map((_, i) => `task-${i}`), ...lab.acceptance.map((_, i) => `check-${i}`)];
  const ticked = itemKeys.filter((key) => checks.includes(key)).length;
  const ready = ticked === itemKeys.length && lessonsLeft.length === 0;

  const toggleCheck = (key: string) => {
    const wasTicked = checks.includes(key);
    const next = wasTicked ? checks.filter((item) => item !== key) : [...checks, key];
    localStorage.setItem(checksKey, JSON.stringify(next));
    setChecks(next);
    // Unticking anything re-opens a completed lab: completion always matches the evidence.
    if (complete && wasTicked) set(lab.id, false);
  };

  const checklist = (items: string[], prefix: string) => (
    <ul className="lab-checklist">
      {items.map((item, i) => {
        const key = `${prefix}-${i}`;
        return (
          <li key={key}>
            <label>
              <input type="checkbox" checked={checks.includes(key)} onChange={() => toggleCheck(key)} />
              <span>{rich(item)}</span>
            </label>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      <Header />
      <main className="lesson-layout">
        <ModuleNav path={path} milestone={milestone} activeId={lab.id} done={done} />

        <article className="lesson-content">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Learn</Link><span>/</span><Link to={`/paths/${path.id}`}>{path.shortTitle}</Link><span>/</span><Link to={`/paths/${path.id}#${milestone.id}`}>Milestone {milestoneNumber}</Link><span>/</span><span>{module.title}</span>
          </nav>
          <p className="eyebrow">{module.title} · Module lab</p>
          <h1>{lab.title}</h1>
          <p className="lesson-summary">{rich(lab.brief)}</p>

          <dl className="lab-facts">
            <div><dt>Estimated time</dt><dd>About {formatMinutes(lab.minutes)}</dd></div>
            <div><dt>Submit</dt><dd>{submissionLabels[lab.submission]}</dd></div>
            <div><dt>Reviewed by</dt><dd>Your mentor</dd></div>
            <div><dt>Checklist</dt><dd>{ticked} of {itemKeys.length} done</dd></div>
          </dl>

          <section className="lesson-section" id="tasks">
            <h2>Tasks</h2>
            <p className="lab-hint">Tick each task when it is done and committed.</p>
            {checklist(lab.tasks, 'task')}
          </section>

          <section className="lesson-section" id="criteria">
            <h2>Acceptance criteria</h2>
            <p className="lab-hint">Tick a criterion only when you can show the evidence to your mentor.</p>
            {checklist(lab.acceptance, 'check')}
          </section>

          <section className="lesson-section" id="stretch">
            <h2>Stretch goal</h2>
            <div className="callout callout--tip">
              <span>Optional</span>
              <p>{rich(lab.stretch)}</p>
            </div>
          </section>

          <section className="checkpoint">
            <div>
              <span>Checkpoint</span>
              <h2>{complete ? 'Lab complete' : 'Finish the lab'}</h2>
              {complete ? (
                <p>Share your submission with your mentor for review.</p>
              ) : lessonsLeft.length > 0 ? (
                <p>Complete the module’s lessons first: {lessonsLeft.map((lesson) => lesson.title).join(', ')}.</p>
              ) : (
                <p>Every task and every acceptance criterion must be ticked before the lab counts as complete.</p>
              )}
            </div>
            <button type="button" className={complete ? 'button button--done' : 'button'} onClick={() => set(lab.id, !complete)} disabled={!complete && !ready}>
              {complete ? 'Completed ✓' : 'Mark lab complete'}
            </button>
          </section>

          <RouteBlock path={path} current={step} done={done} />
        </article>

        <Toc items={[{ id: 'tasks', label: 'Tasks' }, { id: 'criteria', label: 'Acceptance criteria' }, { id: 'stretch', label: 'Stretch goal' }, { id: 'keep-going', label: 'Keep going' }]} />
      </main>
    </>
  );
}
