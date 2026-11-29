import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { ProgressBar, StepMark } from '../components/Progress';
import { labsOf, lessonsOf, milestoneMinutes, moduleMinutes, modulesOf, pathMinutes, paths, type Module, type Path } from '../data/curriculum';
import { isModuleDone, stepsOf, summarise, useProgress } from '../lib/progress';
import { formatMinutes, plural } from '../lib/text';

export function PathPage({ path }: { path: Path }) {
  const { done } = useProgress(path.id);
  const { hash } = useLocation();
  const summary = summarise(path, done);
  const steps = stepsOf(path);
  const nextPath = paths[paths.indexOf(path) + 1];

  // Launchpad deep-links to milestones (`/paths/<id>#<milestone-id>`). The page renders after the
  // browser's own anchor scroll, so scroll to the milestone once it exists.
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
  }, [hash, path.id]);

  const stepNumber = (id: string) => steps.findIndex((step) => step.id === id) + 1;
  const stateOf = (id: string) => (done.includes(id) ? 'done' : summary.next?.id === id ? 'current' : 'todo');
  /** Estimated time still to do in these modules, counting only unfinished lessons and labs. */
  const remaining = (modules: Module[]) =>
    modules.reduce(
      (total, module) =>
        total +
        module.lessons.filter((lesson) => !done.includes(lesson.id)).reduce((sum, lesson) => sum + lesson.content.minutes, 0) +
        (done.includes(module.lab.id) ? 0 : module.lab.minutes),
      0,
    );

  return (
    <>
      <Header />
      <main className="lp-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Learn</Link><span>/</span><Link to="/">Learning paths</Link><span>/</span><span aria-current="page">{path.shortTitle}</span>
        </nav>

        <header className="lp-path-hero">
          <div>
            <p className="eyebrow">Learning path {path.number}</p>
            <h1>{path.title}</h1>
            <p className="lp-path-hero__lead">{path.summary}</p>
            <p className="lp-card__meta">
              {path.level} · {plural(path.milestones.length, 'milestone')} · {plural(modulesOf(path).length, 'module')} · {plural(lessonsOf(path).length, 'lesson')} · {plural(labsOf(path).length, 'lab')}
            </p>
            <p className="lp-card__meta">
              About {formatMinutes(pathMinutes(path))} of lessons and labs, plus milestone projects · {path.pace}
            </p>
            <p className="lp-path-hero__audience"><strong>Who it’s for:</strong> {path.audience}.</p>
          </div>
          <aside className="resume-card" aria-label="Your progress">
            <ProgressBar completed={summary.completed} total={summary.total} label="Your progress" />
            {summary.next ? (
              <>
                <p className="resume-card__next">
                  {summary.status === 'not-started' ? 'First step' : 'Up next'}: <strong>{summary.next.title}</strong>
                  <span>{summary.next.kind === 'lab' ? 'Module lab' : 'Lesson'} · {formatMinutes((summary.next.kind === 'lab' ? summary.next.item.minutes : summary.next.item.content.minutes))} · {summary.next.module.title}</span>
                </p>
                <Link className="button" to={summary.next.href}>
                  {summary.status === 'not-started' ? 'Start the path' : 'Continue'} <span aria-hidden="true">→</span>
                </Link>
              </>
            ) : (
              <p className="resume-card__next"><strong>Path complete.</strong> Share your capstone with your mentor.</p>
            )}
          </aside>
        </header>

        <section className="lp-columns">
          <div className="info-card">
            <h2>What you’ll learn</h2>
            <ul className="outcome-list">
              {path.outcomes.map((outcome) => <li key={outcome}><span>✓</span>{outcome}</li>)}
            </ul>
          </div>
          <div className="info-card">
            <h2>Before you start</h2>
            <ul className="info-card__list">
              {path.prerequisites.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <h3 className="info-card__subhead">How it works</h3>
            <p className="info-card__text">{path.pace} Every module ends with a hands-on lab you finish only when every acceptance criterion is met, and every milestone ends with a mentor-reviewed project.</p>
          </div>
        </section>

        <section className="lp-route" aria-labelledby="route-heading">
          <h2 id="route-heading">Start at the top, or jump to any step</h2>
          <ol className="stepper">
            {path.milestones.map((milestone, index) => {
              const ids = milestone.modules.flatMap((module) => [...module.lessons.map((lesson) => lesson.id), module.lab.id]);
              const finished = ids.filter((id) => done.includes(id)).length;
              return (
                <li className={`stepper__milestone${finished === ids.length ? ' stepper__milestone--done' : ''}`} id={milestone.id} key={milestone.id}>
                  <span className="stepper__number" aria-hidden="true">{finished === ids.length ? '✓' : index + 1}</span>
                  <div className="stepper__body">
                    <p className="stepper__label">
                      Milestone {index + 1}{milestone.capstone ? ' · Capstone' : ''} · {finished} of {ids.length} steps done
                    </p>
                    <p className="stepper__time">
                      <span>About {formatMinutes(milestoneMinutes(milestone))} of lessons and labs</span>
                      {finished > 0 && finished < ids.length && <span> · {formatMinutes(remaining(milestone.modules))} left</span>}
                      {milestone.projects.length > 0 && <span> · plus {milestone.projects.length === 1 ? 'the milestone project' : `${milestone.projects.length} milestone projects`}</span>}
                      {milestone.capstone && <span> · plus the capstone project</span>}
                    </p>
                    <h3>{milestone.title}</h3>
                    <p className="stepper__goal">{milestone.goal}</p>

                    {milestone.modules.map((module) => (
                      <section className="module-block" key={module.id} aria-label={module.title}>
                        <h4>
                          <span className="module-block__title">{module.title}</span>
                          {isModuleDone(module, done) && <span className="chip chip--done">Module complete</span>}
                          <span className="module-block__time" aria-label={`Estimated time: ${formatMinutes(moduleMinutes(module))}`}>
                            {formatMinutes(moduleMinutes(module))}
                          </span>
                        </h4>
                        <ul className="step-list">
                          {module.lessons.map((lesson) => (
                            <li key={lesson.id}>
                              <Link to={`/paths/${path.id}/lessons/${lesson.id}`} className={`step-row step-row--${stateOf(lesson.id)}`}>
                                <StepMark state={stateOf(lesson.id)} />
                                <span className="step-row__type">Lesson {stepNumber(lesson.id)}</span>
                                <span className="step-row__title">{lesson.title}</span>
                                <span className="step-row__time">{formatMinutes(lesson.content.minutes)}</span>
                              </Link>
                            </li>
                          ))}
                          <li>
                            <Link to={`/paths/${path.id}/labs/${module.id}`} className={`step-row step-row--lab step-row--${stateOf(module.lab.id)}`}>
                              <StepMark state={stateOf(module.lab.id)} />
                              <span className="step-row__type">Lab</span>
                              <span className="step-row__title">{module.lab.title}</span>
                              <span className="step-row__time">{formatMinutes(module.lab.minutes)}</span>
                            </Link>
                          </li>
                        </ul>
                      </section>
                    ))}

                    {milestone.projects.map((project) => (
                      <details className="activity-card brief" key={project.title}>
                        <summary>
                          <span>Milestone project · mentor reviewed</span>
                          <strong>{project.title}</strong>
                          <em>{project.summary}</em>
                        </summary>
                        <p>{project.problem}</p>
                        <h5>Deliverables</h5>
                        <ul>{project.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
                        <h5>How it is assessed</h5>
                        <ul>{project.evaluation.map((item) => <li key={item}>{item}</li>)}</ul>
                      </details>
                    ))}
                    {milestone.capstone && (
                      <details className="activity-card brief" open>
                        <summary>
                          <span>Capstone project</span>
                          <strong>{path.capstoneBrief.title}</strong>
                          <em>{path.capstone}</em>
                        </summary>
                        <p>{path.capstoneBrief.scenario}</p>
                        <h5>Phases</h5>
                        <ol>{path.capstoneBrief.phases.map((item) => <li key={item}>{item}</li>)}</ol>
                        <h5>Rubric</h5>
                        <ul>{path.capstoneBrief.rubric.map((item) => <li key={item}>{item}</li>)}</ul>
                      </details>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {nextPath && (
          <section className="next-path" aria-label="Where to go next">
            <p className="eyebrow">Where to go next</p>
            <h2>{nextPath.title}</h2>
            <p>{nextPath.tagline}</p>
            <Link className="text-link" to={`/paths/${nextPath.id}`}>Explore learning path {nextPath.number} <span aria-hidden="true">→</span></Link>
          </section>
        )}
      </main>
    </>
  );
}
