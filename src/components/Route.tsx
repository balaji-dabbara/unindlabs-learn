import { Link } from 'react-router-dom';
import type { Milestone, Path } from '../data/curriculum';
import { moduleStepsOf, stepsOf, type Step } from '../lib/progress';
import { formatMinutes } from '../lib/text';
import { StepMark } from './Progress';

/** Left navigation: every lesson and lab in the current milestone, with status. */
export function ModuleNav({ path, milestone, activeId, done }: { path: Path; milestone: Milestone; activeId: string; done: string[] }) {
  const milestoneNumber = path.milestones.indexOf(milestone) + 1;
  return (
    <aside className="lesson-nav" aria-label={`Milestone ${milestoneNumber} navigation`}>
      <Link className="back-link" to={`/paths/${path.id}#${milestone.id}`}>← {path.shortTitle}</Link>
      <p className="lesson-nav__milestone">Milestone {milestoneNumber}: {milestone.title}</p>
      {milestone.modules.map((module) => (
        <section key={module.id}>
          <h2>{module.title}</h2>
          <ul>
            {[...module.lessons.map((lesson) => ({ id: lesson.id, title: lesson.title, href: `/paths/${path.id}/lessons/${lesson.id}`, lab: false })), { id: module.lab.id, title: `Lab: ${module.lab.title}`, href: `/paths/${path.id}/labs/${module.id}`, lab: true }].map((item) => (
              <li key={item.id}>
                <Link className={`${item.id === activeId ? 'active ' : ''}${item.lab ? 'lesson-nav__lab' : ''}`} to={item.href} aria-current={item.id === activeId ? 'page' : undefined}>
                  <StepMark state={done.includes(item.id) ? 'done' : item.id === activeId ? 'current' : 'todo'} />
                  <span>{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </aside>
  );
}

/** Right-hand "On this page" contents. */
export function Toc({ items }: { items: { id: string; label: string }[] }) {
  return (
    <aside className="toc" aria-label="On this page">
      <p>On this page</p>
      <ul>
        {items.map((item) => (
          <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>
        ))}
      </ul>
    </aside>
  );
}

/** The first sentence of what comes next, so learners see how the next step follows from this one. */
const teaser = (step: Step) => {
  const text = step.kind === 'lab' ? step.item.brief : step.item.content.overview;
  const first = text.match(/^.+?[.!?](\s|$)/)?.[0] ?? text;
  return first.replace(/`/g, '').trim();
};

/** "Keep going on your route": where you are in the module and path, and what comes next. */
export function RouteBlock({ path, current, done }: { path: Path; current: Step; done: string[] }) {
  const all = stepsOf(path);
  const index = all.findIndex((step) => step.id === current.id);
  const moduleSteps = moduleStepsOf(path, current.module);
  const next = all[index + 1];
  const previous = all[index - 1];

  return (
    <section className="route-block" id="keep-going" aria-labelledby="keep-going-heading">
      <h2 id="keep-going-heading">Keep going on your route</h2>
      <p className="route-block__where">
        {path.title} · Step {index + 1} of {all.length}
      </p>
      <ol className="route-block__steps">
        {moduleSteps.map((step) => (
          <li key={step.id} className={step.id === current.id ? 'is-current' : ''}>
            <StepMark state={done.includes(step.id) ? 'done' : step.id === current.id ? 'current' : 'todo'} />
            {step.id === current.id ? (
              <span>{step.title} <em>· You are here</em></span>
            ) : (
              <Link to={step.href}>{step.kind === 'lab' ? `Lab: ${step.title}` : step.title}</Link>
            )}
          </li>
        ))}
      </ol>
      <div className="route-block__nav">
        {previous ? <Link to={previous.href}>← Previous: {previous.title}</Link> : <span />}
        {next ? (
          <Link className="up-next" to={next.href}>
            <span className="up-next__label">Up next · {next.kind === 'lab' ? 'Module lab' : 'Lesson'} · {formatMinutes(next.kind === 'lab' ? next.item.minutes : next.item.content.minutes)}</span>
            <strong>{next.title}</strong>
            <span className="up-next__teaser">{teaser(next)}</span>
            <span className="up-next__cta">Continue →</span>
          </Link>
        ) : (
          <Link className="up-next" to={`/paths/${path.id}`}>
            <span className="up-next__label">End of the path</span>
            <strong>Review your progress</strong>
            <span className="up-next__cta">Back to the path →</span>
          </Link>
        )}
      </div>
    </section>
  );
}
