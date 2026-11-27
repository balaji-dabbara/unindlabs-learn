import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { Header } from './components/Header';
import { PathCard } from './components/PathCard';
import { lessonsOf, modulesOf, paths, type Path } from './data/curriculum';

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
      localStorage.setItem(`lms-progress-${path.id}`, JSON.stringify(next));
      return next;
    });
  };

  const lessonIds = lessonsOf(path).map((item) => item.lesson.id);
  const done = progress.filter((id) => lessonIds.includes(id)).length;
  const percentage = lessonIds.length ? Math.round((done / lessonIds.length) * 100) : 0;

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
                        <span className={module.lessons.every((lesson) => progress.includes(lesson.id)) ? 'status status--done' : 'status'} aria-hidden="true" />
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
                <div><dt>Lessons</dt><dd>{lessonIds.length}</dd></div>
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
                <h2>Milestones, modules and lessons</h2>
              </div>
            </div>
            <p className="curriculum__lead">{path.pace} Each milestone ends with a project that a mentor reviews before you move on.</p>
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
                        <div className="module-card__number">{plural(module.lessons.length, 'lesson')}</div>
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
                        </div>
                      </article>
                    ))}
                  </div>
                  {milestone.projects.length > 0 && (
                    <div className="activity-card">
                      <span>{milestone.projects.length === 1 ? 'Milestone project' : 'Milestone projects'}</span>
                      <ul>
                        {milestone.projects.map((project) => <li key={project}>{project}</li>)}
                      </ul>
                    </div>
                  )}
                  {milestone.capstone && (
                    <div className="activity-card">
                      <span>Capstone project</span>
                      <p>{path.capstone}</p>
                    </div>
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

function LessonPage({ path }: { path: Path }) {
  const { lessonId } = useParams();
  const match = lessonsOf(path).find((item) => item.lesson.id === lessonId);
  const [complete, setComplete] = useState(() => readProgress(path.id).includes(lessonId || ''));

  if (!match) return <Navigate to={`/paths/${path.id}`} replace />;

  const { lesson, module, milestone } = match;
  const milestoneNumber = path.milestones.indexOf(milestone) + 1;
  const project = milestone.projects[0];

  const toggleComplete = () => {
    const current = readProgress(path.id);
    const next = complete ? current.filter((id) => id !== lessonId) : [...new Set([...current, lessonId || ''])];
    localStorage.setItem(`lms-progress-${path.id}`, JSON.stringify(next));
    setComplete(!complete);
  };

  return (
    <>
      <Header search="" onSearch={() => undefined} />
      <main className="lesson-layout">
        <aside className="lesson-nav">
          <Link className="back-link" to={`/paths/${path.id}#${milestone.id}`}>← Milestone {milestoneNumber}: {milestone.title}</Link>
          {milestone.modules.map((item) => (
            <section key={item.id}>
              <h2>{item.title}</h2>
              <ul>
                {item.lessons.map((entry) => (
                  <li key={entry.id}>
                    <Link className={entry.id === lessonId ? 'active' : ''} to={`/paths/${path.id}/lessons/${entry.id}`}>
                      {entry.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </aside>

        <article className="lesson-content">
          <div className="breadcrumb"><Link to="/">Learning</Link><span>/</span><Link to={`/paths/${path.id}`}>{path.shortTitle}</Link><span>/</span><Link to={`/paths/${path.id}#${milestone.id}`}>Milestone {milestoneNumber}</Link><span>/</span><span>{module.title}</span></div>
          <p className="eyebrow">{module.title}</p>
          <h1>{lesson.title}</h1>
          <p className="lesson-summary">Milestone {milestoneNumber}, {milestone.title}: {lowerFirst(milestone.goal)}</p>

          <section className="lesson-section">
            <h2>Learning objectives</h2>
            <ul>
              <li>Explain {lowerFirst(lesson.title)} in your own words and why teams use it.</li>
              <li>Apply it in a small, testable piece of work.</li>
              <li>Note the trade-offs and open questions to raise in review.</li>
            </ul>
          </section>

          <section className="lesson-section">
            <h2>Hands-on activity</h2>
            <div className="activity-card">
              <span>Practice</span>
              <h3>{project ? 'Build towards your milestone project' : 'Build towards your capstone'}</h3>
              <p>{project ? `${project}.` : path.capstone}</p>
              <ul>
                <li>Define one clear acceptance criterion.</li>
                <li>Implement the smallest useful example.</li>
                <li>Run at least one verification or review check.</li>
              </ul>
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
        </Route>
      ))}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
