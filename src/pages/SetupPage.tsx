import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { ProgressBar } from '../components/Progress';
import type { Path } from '../data/curriculum';
import { stepsOf } from '../lib/progress';
import { rich } from '../lib/text';

const setupKey = (pathId: string) => `lms-setup-${pathId}`;
const setupEvent = 'lms-setup-change';

export function readSetup(pathId: string): string[] {
  try {
    return JSON.parse(localStorage.getItem(setupKey(pathId)) || '[]') as string[];
  } catch {
    return [];
  }
}

/** Ticked setup items for a path, kept in sync across components. */
export function useSetup(pathId: string) {
  const [done, setDone] = useState<string[]>(() => readSetup(pathId));
  useEffect(() => {
    const sync = () => setDone(readSetup(pathId));
    sync();
    window.addEventListener(setupEvent, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(setupEvent, sync);
      window.removeEventListener('storage', sync);
    };
  }, [pathId]);
  const toggle = (id: string) => {
    const current = readSetup(pathId);
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    localStorage.setItem(setupKey(pathId), JSON.stringify(next));
    window.dispatchEvent(new window.Event(setupEvent));
  };
  return { done, toggle };
}

/** "Before you start": the minimum tools to install before the first milestone. */
export function SetupPage({ path }: { path: Path }) {
  const { done, toggle } = useSetup(path.id);
  if (!path.setup) return <Navigate to={`/paths/${path.id}`} replace />;

  const { items, intro } = path.setup;
  const completed = items.filter((item) => done.includes(item.id)).length;
  const firstStep = stepsOf(path)[0];

  return (
    <>
      <Header />
      <main className="lp-page setup-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Learn</Link><span>/</span><Link to={`/paths/${path.id}`}>{path.shortTitle}</Link><span>/</span><span aria-current="page">Before you start</span>
        </nav>
        <p className="eyebrow">Step 0 · Before you start</p>
        <h1>Set up your tools</h1>
        <p className="lesson-summary">{rich(intro)}</p>
        <div className="setup-progress">
          <ProgressBar completed={completed} total={items.length} label="Setup" />
        </div>

        <ol className="setup-list">
          {items.map((item, index) => {
            const isDone = done.includes(item.id);
            return (
              <li key={item.id} id={item.id} className={`setup-item${isDone ? ' setup-item--done' : ''}`}>
                <div className="setup-item__head">
                  <span className="setup-item__number" aria-hidden="true">{isDone ? '✓' : index + 1}</span>
                  <div>
                    <h2>{item.title}{item.required && <span className="chip">Required</span>}</h2>
                    <p>{item.why}</p>
                  </div>
                </div>
                <ol className="setup-item__steps">
                  {item.steps.map((step) => <li key={step}>{rich(step)}</li>)}
                </ol>
                <ul className="setup-item__links">
                  {item.links.map(([title, url]) => (
                    <li key={url}><a href={url} target="_blank" rel="noreferrer">{title} <span aria-hidden="true">↗</span></a></li>
                  ))}
                </ul>
                <div className="setup-item__verify">
                  <span>Check it works</span>
                  {/[.!?]$/.test(item.verify) ? <em>{item.verify}</em> : <code>{item.verify}</code>}
                </div>
                <label className="setup-item__tick">
                  <input type="checkbox" checked={isDone} onChange={() => toggle(item.id)} />
                  <span>{isDone ? 'Done' : 'I have installed this and the check works'}</span>
                </label>
              </li>
            );
          })}
        </ol>

        <section className="checkpoint">
          <div>
            <span>Ready?</span>
            <h2>{completed === items.length ? 'Your tools are ready' : `${items.length - completed} to go`}</h2>
            <p>Stuck on a step? Ask your mentor or your AI assistant, and include the exact error message.</p>
          </div>
          {firstStep && (
            <Link className="button" to={firstStep.href}>Start Milestone 1 <span aria-hidden="true">→</span></Link>
          )}
        </section>
      </main>
    </>
  );
}
