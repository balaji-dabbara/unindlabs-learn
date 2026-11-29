import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { ProgressBar, StepMark } from '../components/Progress';
import { ResetProgress } from '../components/ResetProgress';
import { useSetup } from './SetupPage';
import { labsOf, lessonsOf, milestoneMinutes, moduleMinutes, modulesOf, pathMinutes, paths, type Module, type Path } from '../data/curriculum';
import { isModuleDone, stepsOf, summarise, useProgress } from '../lib/progress';
import { formatMinutes, plural } from '../lib/text';

export function PathPage({ path }: { path: Path }) {
  const { done } = useProgress(path.id);
  const { done: setupItems } = useSetup(path.id);
  const setupDone = path.setup ? path.setup.items.filter((item) => setupItems.includes(item.id)).length : 0;
  const { hash } = useLocation();
  const summary = summarise(path, done);
  const steps = stepsOf(path);
  const nextPath = paths[paths.indexOf(path) + 1];

  // Milestones start collapsed except the one with your next step (or the first). Modules inside an
  // open milestone start open; `collapsedModules` records the ones you close.
  const defaultMilestone = summary.next?.milestone.id ?? path.milestones[0].id;
  const [openMilestones, setOpenMilestones] = useState<string[]>(() => [defaultMilestone]);
  const [collapsedModules, setCollapsedModules] = useState<string[]>([]);

  const toggleMilestone = (id: string) =>
    setOpenMilestones((open) => (open.includes(id) ? open.filter((item) => item !== id) : [...open, id]));
  const toggleModule = (id: string) =>
    setCollapsedModules((closed) => (closed.includes(id) ? closed.filter((item) => item !== id) : [...closed, id]));
  const expandAll = () => {
    setOpenMilestones(path.milestones.map((milestone) => milestone.id));
    setCollapsedModules([]);
  };
  const collapseAll = () => setOpenMilestones([]);
  const allExpanded = openMilestones.length === path.milestones.length && collapsedModules.length === 0;
  const allCollapsed = openMilestones.length === 0;

  // Launchpad deep-links to milestones (`/paths/<id>#<milestone-id>`). Open that milestone, then
  // scroll to it once it exists (the page renders after the browser's own anchor scroll).
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    if (path.milestones.some((milestone) => milestone.id === id)) {
      setOpenMilestones((open) => (open.includes(id) ? open : [...open, id]));
    }
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, [hash, path.id, path.milestones]);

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
            <ResetProgress pathId={path.id} modules={modulesOf(path)} scope="the whole path" done={done} />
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

        {path.setup && (
          <section className={`setup-card${setupDone === path.setup.items.length ? ' setup-card--done' : ''}`} aria-labelledby="setup-heading">
            <span className="setup-card__number" aria-hidden="true">{setupDone === path.setup.items.length ? '✓' : 0}</span>
            <div className="setup-card__body">
              <p className="stepper__label">Step 0 · Before you start · {setupDone} of {path.setup.items.length} tools ready</p>
              <h2 id="setup-heading">Set up your tools</h2>
              <p>{path.setup.items.map((item) => item.title).join(', ')}. Links and steps for Windows and macOS.</p>
            </div>
            <Link className="button" to={`/paths/${path.id}/setup`}>
              {setupDone === path.setup.items.length ? 'Review setup' : 'Open the setup guide'} <span aria-hidden="true">→</span>
            </Link>
          </section>
        )}

        <section className="lp-route" aria-labelledby="route-heading">
          <div className="lp-route__head">
            <h2 id="route-heading">Start at the top, or jump to any step</h2>
            <div className="lp-route__toggles" role="group" aria-label="Show or hide milestones">
              <button type="button" onClick={expandAll} disabled={allExpanded}>Expand all</button>
              <button type="button" onClick={collapseAll} disabled={allCollapsed}>Collapse all</button>
            </div>
          </div>
          <ol className="stepper">
            {path.milestones.map((milestone, index) => {
              const ids = milestone.modules.flatMap((module) => [...module.lessons.map((lesson) => lesson.id), module.lab.id]);
              const finished = ids.filter((id) => done.includes(id)).length;
              const isOpen = openMilestones.includes(milestone.id);
              const bodyId = `${milestone.id}-body`;
              return (
                <li className={`stepper__milestone${finished === ids.length ? ' stepper__milestone--done' : ''}${isOpen ? ' is-open' : ''}`} id={milestone.id} key={milestone.id}>
                  <span className="stepper__number" aria-hidden="true">{finished === ids.length ? '✓' : index + 1}</span>
                  <div className="stepper__body">
                    <h3 className="stepper__heading">
                      <button type="button" className="stepper__toggle" aria-expanded={isOpen} aria-controls={bodyId} onClick={() => toggleMilestone(milestone.id)}>
                        <span className="stepper__label">
                          Milestone {index + 1}{milestone.capstone ? ' · Capstone' : ''} · {finished} of {ids.length} steps done
                        </span>
                        <span className="stepper__time">
                          <span>About {formatMinutes(milestoneMinutes(milestone))} of lessons and labs</span>
                          {finished > 0 && finished < ids.length && <span> · {formatMinutes(remaining(milestone.modules))} left</span>}
                          {milestone.projects.length > 0 && <span> · plus {milestone.projects.length === 1 ? 'the milestone project' : `${milestone.projects.length} milestone projects`}</span>}
                          {milestone.capstone && <span> · plus the capstone project</span>}
                        </span>
                        <span className="stepper__title">{milestone.title}</span>
                        <span className="chevron" aria-hidden="true" />
                      </button>
                    </h3>
                    <div className="stepper__summary">
                      <p className="stepper__goal">{milestone.goal}</p>
                      <ResetProgress pathId={path.id} modules={milestone.modules} scope={`Milestone ${index + 1}`} done={done} />
                    </div>

                    <div id={bodyId} className="stepper__content" hidden={!isOpen}>
                      {milestone.modules.map((module) => {
                        const moduleOpen = !collapsedModules.includes(module.id);
                        const listId = `${milestone.id}-${module.id}-steps`;
                        return (
                          <section className={`module-block${moduleOpen ? ' is-open' : ''}`} key={module.id} aria-label={module.title}>
                            <h4>
                              <button type="button" className="module-block__toggle" aria-expanded={moduleOpen} aria-controls={listId} onClick={() => toggleModule(module.id)}>
                                <span className="chevron" aria-hidden="true" />
                                <span className="module-block__title">{module.title}</span>
                                {isModuleDone(module, done) && <span className="chip chip--done">Module complete</span>}
                                <span className="module-block__count">{plural(module.lessons.length, 'lesson')} + lab</span>
                                <span className="module-block__time" aria-label={`Estimated time: ${formatMinutes(moduleMinutes(module))}`}>
                                  {formatMinutes(moduleMinutes(module))}
                                </span>
                              </button>
                            </h4>
                            <div id={listId} hidden={!moduleOpen}>
                            {module.intro && <p className="module-block__intro">{module.intro}</p>}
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
                            </div>
                          </section>
                        );
                      })}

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
