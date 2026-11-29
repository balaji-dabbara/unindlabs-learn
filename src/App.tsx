import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { Header } from './components/Header';
import { PathCard } from './components/PathCard';
import { labsOf, lessonsOf, modulesOf, paths, progressIdsOf, submissionLabels, type Milestone, type Module, type Path } from './data/curriculum';

function readProgress(pathId: string) {
  try {
    return JSON.parse(localStorage.getItem(`lms-progress-${pathId}`) || '[]') as string[];
  } catch {
    return [];
  }
}

function Home() {
  const [search, setSearch] = useState('');

  const filteredPaths = useMemo(() => {
    const term = search.toLowerCase().trim();
    if (!term) return paths;
    return paths.filter((path) =>
      [path.title, path.summary, path.level, ...path.outcomes, ...lessonsOf(path).map((item) => item.lesson.title)]
        .join(' ')
        .toLowerCase()
        .includes(term),
    );
  }, [search]);

  return (
    <>
      <Header search={search} onSearch={setSearch} />
      <main>
        <section className="hero">
          <div className="hero__inner">
            <p className="eyebrow">UNIND Learning Platform</p>
            <h1>Build practical skills.<br />Learn your next step.</h1>
            <p className="hero__lead">Structured engineering paths with hands-on labs, project briefs and milestone-based progression.</p>
            <label className="hero-search">
              <span className="visually-hidden">Search all learning content</span>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
                <path d="m21 21-4.35-4.35m1.35-5.15a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search paths, outcomes and topics" type="search" />
            </label>
          </div>
        </section>

        <section className="browse section-pad">
          <div className="section-head">
            <div>
              <p className="eyebrow">Learning catalogue</p>
              <h2>Choose a learning path</h2>
            </div>
            <span className="result-count">{filteredPaths.length} paths</span>
          </div>
          {filteredPaths.length ? (
            <div className="path-grid">
              {filteredPaths.map((path) => <PathCard key={path.id} path={path} />)}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No matching paths</h3>
              <p>Try a shorter search or browse the full catalogue.</p>
              <button type="button" onClick={() => setSearch('')}>Clear search</button>
            </div>
          )}
        </section>
      </main>
    </>
  );
}

function ResourceLink({ title, provider, url, description }: { title: string; provider: string; url: string; description: string }) {
  return (
    <a className="resource-card" href={url} target="_blank" rel="noreferrer">
      <span className="resource-card__provider">{provider}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="resource-card__link">Visit resource <span aria-hidden="true">↗</span></span>
    </a>
  );
}

function ResourcesPage() {
  return (
    <>
      <Header search="" onSearch={() => undefined} />
      <main>
        <section className="resources-hero">
          <div>
            <p className="eyebrow">Curated learning</p>
            <h1>External learning sources</h1>
            <p>Official learning resources selected to support the four UNIND learning paths.</p>
          </div>
        </section>
        <section className="resources section-pad">
          <div className="resource-grid">
            <ResourceLink title="Microsoft Learn" provider="Microsoft" url="https://learn.microsoft.com/en-us/training/browse/" description="Official role-based training, modules and practical learning paths." />
            <ResourceLink title="OpenAI API docs" provider="OpenAI" url="https://developers.openai.com/api/docs" description="Official API patterns and implementation guidance." />
            <ResourceLink title="Claude Academy" provider="Anthropic" url="https://academy.claude.com/" description="Practical prompt, workflow and AI-assisted learning content." />
          </div>
        </section>
      </main>
    </>
  );
}

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

/** Lower-cases a leading capital for mid-sentence use, but leaves acronyms like "SQL" or "HTTP" alone. */
const lowerFirst = (text: string) =>
  /^[A-Z][a-z]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** Renders `backtick` spans in lesson text as inline code. */
const rich = (text: string) =>
  text.split(/(`[^`]+`)/g).map((part, index) =>
    part.startsWith('`') && part.endsWith('`') ? <code key={index}>{part.slice(1, -1)}</code> : part,
  );

function saveProgress(pathId: string, ids: string[]) {
  localStorage.setItem(`lms-progress-${pathId}`, JSON.stringify(ids));
}

const isModuleDone = (module: Module, progress: string[]) =>
  module.lessons.every((lesson) => progress.includes(lesson.id)) && progress.includes(module.lab.id);

function PathPage({ path }: { path: Path }) {
  const [progress, setProgress] = useState(() => readProgress(path.id));
  const { hash } = useLocation();

  // Launchpad deep-links to milestones (`/paths/<id>#<milestone-id>`). The page renders after the
  // browser's own anchor scroll, so scroll to the milestone once it exists.
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
  }, [hash, path.id]);

  const toggleLesson = (lessonId: string) => {
    setProgress((current) => {
      const next = current.includes(lessonId)
        ? current.filter((item) => item !== lessonId)
        : [...current, lessonId];
      saveProgress(path.id, next);
      return next;
    });
  };

  const allIds = progressIdsOf(path);
  const done = progress.filter((id) => allIds.includes(id)).length;
  const percentage = allIds.length ? Math.round((done / allIds.length) * 100) : 0;
  const labCount = labsOf(path).length;

  return (
    <>
      <Header search="" onSearch={() => undefined} />
      <main className="path-layout">
        <aside className="path-sidebar">
          <Link className="back-link" to="/">← All learning paths</Link>
          <div className="path-sidebar__title">
            <span>Path {path.number}</span>
            <h2>{path.shortTitle}</h2>
          </div>
          <div className="progress-block">
            <div className="progress-block__label"><span>Your progress</span><strong>{percentage}%</strong></div>
            <div className="progress-track"><span style={{ width: `${percentage}%` }} /></div>
          </div>
          <nav className="module-nav" aria-label={`${path.title} milestones`}>
            {path.milestones.map((milestone, index) => (
              <section key={milestone.id}>
                <h3>{index + 1}. {milestone.title}</h3>
                <ul>
                  {milestone.modules.map((module) => (
                    <li key={module.id}>
                      <a href={`#${milestone.id}`}>
                        <span className={isModuleDone(module, progress) ? 'status status--done' : 'status'} aria-hidden="true" />
                        <span>{module.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </nav>
        </aside>

        <div className="path-main">
          <div className="path-hero">
            <p className="eyebrow">Path {path.number} · {path.level}</p>
            <h1>{path.title}</h1>
            <p>{path.summary}</p>
          </div>

          <div className="path-info-grid">
            <section className="info-card">
              <h2>Learning outcomes</h2>
              <ul className="outcome-list">
                {path.outcomes.map((outcome) => <li key={outcome}><span>✓</span>{outcome}</li>)}
              </ul>
            </section>
            <section className="info-card">
              <h2>Path overview</h2>
              <dl className="overview-list">
                <div><dt>Level</dt><dd>{path.level}</dd></div>
                <div><dt>Milestones</dt><dd>{path.milestones.length}</dd></div>
                <div><dt>Modules</dt><dd>{modulesOf(path).length}</dd></div>
                <div><dt>Lessons</dt><dd>{lessonsOf(path).length}</dd></div>
                <div><dt>Hands-on labs</dt><dd>{labCount}</dd></div>
              </dl>
              <h3 className="info-card__subhead">Who it’s for</h3>
              <p className="info-card__text">{path.audience}</p>
              <h3 className="info-card__subhead">Before you start</h3>
              <ul className="info-card__list">
                {path.prerequisites.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </div>

          <section className="curriculum">
            <div className="section-head">
              <div>
                <p className="eyebrow">Syllabus</p>
                <h2>Milestones, modules and labs</h2>
              </div>
            </div>
            <p className="curriculum__lead">{path.pace} Every module ends with a hands-on lab that you finish only when every acceptance criterion is met. Each milestone ends with a project that a mentor reviews before you move on.</p>
            <ol className="milestone-list">
              {path.milestones.map((milestone, index) => (
                <li className="milestone" id={milestone.id} key={milestone.id}>
                  <div className="milestone__head">
                    <span className="milestone__label">Milestone {index + 1}{milestone.capstone ? ' · Capstone' : ''}</span>
                    <h3>{milestone.title}</h3>
                    <p>{milestone.goal}</p>
                  </div>
                  <div className="module-grid">
                    {milestone.modules.map((module) => (
                      <article className="module-card" key={module.id}>
                        <div className="module-card__number">{plural(module.lessons.length, 'lesson')} + lab</div>
                        <div>
                          <h4>{module.title}</h4>
                          <ul>
                            {module.lessons.map((lesson) => (
                              <li key={lesson.id}>
                                <button type="button" onClick={() => toggleLesson(lesson.id)} className={progress.includes(lesson.id) ? 'lesson-check lesson-check--done' : 'lesson-check'} aria-label={progress.includes(lesson.id) ? `Mark ${lesson.title} incomplete` : `Mark ${lesson.title} complete`}>
                                  {progress.includes(lesson.id) ? '✓' : ''}
                                </button>
                                <Link to={`/paths/${path.id}/lessons/${lesson.id}`}>{lesson.title}</Link>
                              </li>
                            ))}
                          </ul>
                          <Link className={progress.includes(module.lab.id) ? 'lab-link lab-link--done' : 'lab-link'} to={`/paths/${path.id}/labs/${module.id}`}>
                            <span className="lab-link__label">{progress.includes(module.lab.id) ? 'Lab complete ✓' : 'Module lab'}</span>
                            <span>{module.lab.title}</span>
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>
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
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>
    </>
  );
}

function ModuleNav({ path, milestone, activeId }: { path: Path; milestone: Milestone; activeId: string }) {
  const milestoneNumber = path.milestones.indexOf(milestone) + 1;
  return (
    <aside className="lesson-nav">
      <Link className="back-link" to={`/paths/${path.id}#${milestone.id}`}>← Milestone {milestoneNumber}: {milestone.title}</Link>
      {milestone.modules.map((item) => (
        <section key={item.id}>
          <h2>{item.title}</h2>
          <ul>
            {item.lessons.map((entry) => (
              <li key={entry.id}>
                <Link className={entry.id === activeId ? 'active' : ''} to={`/paths/${path.id}/lessons/${entry.id}`}>
                  {entry.title}
                </Link>
              </li>
            ))}
            <li>
              <Link className={item.lab.id === activeId ? 'active lesson-nav__lab' : 'lesson-nav__lab'} to={`/paths/${path.id}/labs/${item.id}`}>
                Lab: {item.lab.title}
              </Link>
            </li>
          </ul>
        </section>
      ))}
    </aside>
  );
}

function LessonPage({ path }: { path: Path }) {
  const { lessonId } = useParams();
  const match = lessonsOf(path).find((item) => item.lesson.id === lessonId);
  const [complete, setComplete] = useState(() => readProgress(path.id).includes(lessonId || ''));

  useEffect(() => setComplete(readProgress(path.id).includes(lessonId || '')), [path.id, lessonId]);

  if (!match) return <Navigate to={`/paths/${path.id}`} replace />;

  const { lesson, module, milestone } = match;
  const milestoneNumber = path.milestones.indexOf(milestone) + 1;
  const position = module.lessons.indexOf(lesson);
  const nextLesson = module.lessons[position + 1];

  const toggleComplete = () => {
    const current = readProgress(path.id);
    const next = complete ? current.filter((id) => id !== lessonId) : [...new Set([...current, lessonId || ''])];
    saveProgress(path.id, next);
    setComplete(!complete);
  };

  return (
    <>
      <Header search="" onSearch={() => undefined} />
      <main className="lesson-layout">
        <ModuleNav path={path} milestone={milestone} activeId={lesson.id} />

        <article className="lesson-content">
          <div className="breadcrumb"><Link to="/">Learning</Link><span>/</span><Link to={`/paths/${path.id}`}>{path.shortTitle}</Link><span>/</span><Link to={`/paths/${path.id}#${milestone.id}`}>Milestone {milestoneNumber}</Link><span>/</span><span>{module.title}</span></div>
          <p className="eyebrow">{module.title} · Lesson {position + 1} of {module.lessons.length}</p>
          <h1>{lesson.title}</h1>
          <p className="lesson-summary">{rich(lesson.content.overview)}</p>
          <p className="lesson-context">Milestone {milestoneNumber}, {milestone.title}: {lowerFirst(milestone.goal)}</p>

          <section className="lesson-section">
            <h2>Key concepts</h2>
            <ul>{lesson.content.concepts.map((item) => <li key={item}>{rich(item)}</li>)}</ul>
          </section>

          <section className="lesson-section">
            <h2>Try it</h2>
            <div className="activity-card">
              <span>Practice</span>
              <p>{rich(lesson.content.practice)}</p>
            </div>
          </section>

          <section className="lesson-section">
            <h2>Common mistakes</h2>
            <ul>{lesson.content.pitfalls.map((item) => <li key={item}>{rich(item)}</li>)}</ul>
          </section>

          <section className="lesson-section">
            <h2>Check your understanding</h2>
            <ol className="check-questions">{lesson.content.check.map((item) => <li key={item}>{rich(item)}</li>)}</ol>
          </section>

          <section className="lesson-section">
            <h2>Learn more from official sources</h2>
            <ul className="reference-list">
              {lesson.content.references.map(([title, url]) => (
                <li key={url}><a href={url} target="_blank" rel="noreferrer">{title} <span aria-hidden="true">↗</span></a></li>
              ))}
            </ul>
          </section>

          <section className="lesson-section">
            <h2>Apply it in the module lab</h2>
            <div className="activity-card">
              <span>Module lab</span>
              <h3>{module.lab.title}</h3>
              <p>{module.lab.brief}</p>
              <Link className="text-link" to={`/paths/${path.id}/labs/${module.id}`}>Open the lab →</Link>
            </div>
          </section>

          <section className="checkpoint">
            <div>
              <span>Checkpoint</span>
              <h2>Ready to continue?</h2>
              <p>Mark this lesson complete when you can explain the concept and show a small implementation.</p>
            </div>
            <button type="button" className={complete ? 'button button--done' : 'button'} onClick={toggleComplete}>{complete ? 'Completed ✓' : 'Mark complete'}</button>
          </section>

          <nav className="next-step" aria-label="Next step">
            {nextLesson ? (
              <Link to={`/paths/${path.id}/lessons/${nextLesson.id}`}>Next lesson: {nextLesson.title} →</Link>
            ) : (
              <Link to={`/paths/${path.id}/labs/${module.id}`}>Next: module lab, {module.lab.title} →</Link>
            )}
          </nav>
        </article>
      </main>
    </>
  );
}

function readChecks(key: string) {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]') as string[];
  } catch {
    return [];
  }
}

function LabPage({ path }: { path: Path }) {
  const { moduleId } = useParams();
  const match = labsOf(path).find((item) => item.module.id === moduleId);
  const checksKey = `lms-lab-${path.id}-${moduleId}`;
  const [checks, setChecks] = useState(() => readChecks(checksKey));
  const [progress, setProgress] = useState(() => readProgress(path.id));

  useEffect(() => {
    setChecks(readChecks(checksKey));
    setProgress(readProgress(path.id));
  }, [checksKey, path.id]);

  if (!match) return <Navigate to={`/paths/${path.id}`} replace />;

  const { lab, module, milestone } = match;
  const milestoneNumber = path.milestones.indexOf(milestone) + 1;
  const complete = progress.includes(lab.id);
  const lessonsLeft = module.lessons.filter((lesson) => !progress.includes(lesson.id));
  const itemKeys = [...lab.tasks.map((_, i) => `task-${i}`), ...lab.acceptance.map((_, i) => `check-${i}`)];
  const ticked = itemKeys.filter((key) => checks.includes(key)).length;
  const ready = ticked === itemKeys.length && lessonsLeft.length === 0;

  const toggleCheck = (key: string) => {
    const next = checks.includes(key) ? checks.filter((item) => item !== key) : [...checks, key];
    localStorage.setItem(checksKey, JSON.stringify(next));
    setChecks(next);
    // Unticking anything re-opens a completed lab: completion always matches the evidence.
    if (complete && checks.includes(key)) {
      const nextProgress = progress.filter((id) => id !== lab.id);
      saveProgress(path.id, nextProgress);
      setProgress(nextProgress);
    }
  };

  const toggleComplete = () => {
    const nextProgress = complete ? progress.filter((id) => id !== lab.id) : [...new Set([...progress, lab.id])];
    saveProgress(path.id, nextProgress);
    setProgress(nextProgress);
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
      <Header search="" onSearch={() => undefined} />
      <main className="lesson-layout">
        <ModuleNav path={path} milestone={milestone} activeId={lab.id} />

        <article className="lesson-content">
          <div className="breadcrumb"><Link to="/">Learning</Link><span>/</span><Link to={`/paths/${path.id}`}>{path.shortTitle}</Link><span>/</span><Link to={`/paths/${path.id}#${milestone.id}`}>Milestone {milestoneNumber}</Link><span>/</span><span>{module.title}</span></div>
          <p className="eyebrow">{module.title} · Module lab</p>
          <h1>{lab.title}</h1>
          <p className="lesson-summary">{rich(lab.brief)}</p>

          <dl className="lab-facts">
            <div><dt>Submit</dt><dd>{submissionLabels[lab.submission]}</dd></div>
            <div><dt>Reviewed by</dt><dd>Your mentor</dd></div>
            <div><dt>Checklist</dt><dd>{ticked} of {itemKeys.length} done</dd></div>
          </dl>

          <section className="lesson-section">
            <h2>Tasks</h2>
            <p className="lab-hint">Tick each task when it is done and committed.</p>
            {checklist(lab.tasks, 'task')}
          </section>

          <section className="lesson-section">
            <h2>Acceptance criteria</h2>
            <p className="lab-hint">Tick a criterion only when you can show the evidence to your mentor.</p>
            {checklist(lab.acceptance, 'check')}
          </section>

          <section className="lesson-section">
            <h2>Stretch goal</h2>
            <div className="activity-card">
              <span>Optional</span>
              <p>{lab.stretch}</p>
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
            <button type="button" className={complete ? 'button button--done' : 'button'} onClick={toggleComplete} disabled={!complete && !ready}>
              {complete ? 'Completed ✓' : 'Mark lab complete'}
            </button>
          </section>
        </article>
      </main>
    </>
  );
}

/** Launchpad links to `/academy/<launchpadId>`; send them to the matching LMS path. */
function AcademyRedirect() {
  const { launchpadId } = useParams();
  const path = paths.find((item) => item.launchpadId === launchpadId);
  return <Navigate to={path ? `/paths/${path.id}` : '/'} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/resources" element={<ResourcesPage />} />
      <Route path="/academy" element={<Navigate to="/" replace />} />
      <Route path="/academy/:launchpadId" element={<AcademyRedirect />} />
      {paths.map((path) => (
        <Route key={path.id}>
          <Route path={`/paths/${path.id}`} element={<PathPage path={path} />} />
          <Route path={`/paths/${path.id}/lessons/:lessonId`} element={<LessonPage path={path} />} />
          <Route path={`/paths/${path.id}/labs/:moduleId`} element={<LabPage path={path} />} />
        </Route>
      ))}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
