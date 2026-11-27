import { useMemo, useState } from 'react';
import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { Header } from './components/Header';
import { PathCard } from './components/PathCard';
import { paths, type Path } from './data/curriculum';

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
      [path.title, path.description, path.level, ...path.outcomes]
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
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search paths and outcomes" type="search" />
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

function PathPage({ path }: { path: Path }) {
  const [progress, setProgress] = useState(() => readProgress(path.id));

  const toggleLesson = (lessonId: string) => {
    setProgress((current) => {
      const next = current.includes(lessonId)
        ? current.filter((item) => item !== lessonId)
        : [...current, lessonId];
      localStorage.setItem(`lms-progress-${path.id}`, JSON.stringify(next));
      return next;
    });
  };

  const lessonCount = path.modules.reduce((count, module) => count + module.lessons.length, 0);
  const percentage = lessonCount ? Math.round((progress.length / lessonCount) * 100) : 0;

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
          <nav className="module-nav" aria-label={`${path.title} modules`}>
            {path.modules.map((module) => (
              <section key={module.id}>
                <h3>{module.title}</h3>
                <ul>
                  {module.lessons.map((lesson) => (
                    <li key={lesson.id}>
                      <Link to={`/paths/${path.id}/lessons/${lesson.id}`}>
                        <span className={progress.includes(lesson.id) ? 'status status--done' : 'status'} aria-hidden="true" />
                        <span>{lesson.title}</span>
                      </Link>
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
            <p>{path.description}</p>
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
                <div><dt>Cadence</dt><dd>{path.cadence}</dd></div>
                <div><dt>Structure</dt><dd>{path.modules.length} modules</dd></div>
              </dl>
            </section>
          </div>

          <section className="curriculum">
            <div className="section-head">
              <div>
                <p className="eyebrow">Curriculum</p>
                <h2>Modules and lessons</h2>
              </div>
            </div>
            <div className="module-grid">
              {path.modules.map((module, index) => (
                <article className="module-card" key={module.id}>
                  <div className="module-card__number">{String(index + 1).padStart(2, '0')}</div>
                  <div>
                    <h3>{module.title}</h3>
                    <p>{module.summary}</p>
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
          </section>
        </div>
      </main>
    </>
  );
}

function LessonPage({ path }: { path: Path }) {
  const { lessonId } = useParams();
  const lessonMatch = path.modules.flatMap((module) => module.lessons.map((lesson) => ({ lesson, moduleTitle: module.title })));
  const match = lessonMatch.find((item) => item.lesson.id === lessonId);
  const [complete, setComplete] = useState(() => readProgress(path.id).includes(lessonId || ''));

  if (!match) return <Navigate to={`/paths/${path.id}`} replace />;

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
          <Link className="back-link" to={`/paths/${path.id}`}>← {path.shortTitle}</Link>
          {path.modules.map((module) => (
            <section key={module.id}>
              <h2>{module.title}</h2>
              <ul>
                {module.lessons.map((lesson) => (
                  <li key={lesson.id}>
                    <Link className={lesson.id === lessonId ? 'active' : ''} to={`/paths/${path.id}/lessons/${lesson.id}`}>
                      {lesson.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </aside>

        <article className="lesson-content">
          <div className="breadcrumb"><Link to="/">Learning</Link><span>/</span><Link to={`/paths/${path.id}`}>{path.shortTitle}</Link><span>/</span><span>{match.moduleTitle}</span></div>
          <p className="eyebrow">{match.moduleTitle}</p>
          <h1>{match.lesson.title}</h1>
          <p className="lesson-summary">{match.lesson.summary}</p>

          <section className="lesson-section">
            <h2>Learning objectives</h2>
            <ul>
              <li>Explain the core concept in your own words.</li>
              <li>Apply the concept to a small, testable implementation.</li>
              <li>Document the trade-offs and questions raised.</li>
            </ul>
          </section>

          <section className="lesson-section">
            <h2>Hands-on activity</h2>
            <div className="activity-card">
              <span>Practice</span>
              <h3>Build an implementation checkpoint</h3>
              <p>Create a small artefact that demonstrates this lesson concept. Keep a short implementation note covering assumptions, verification steps and remaining risks.</p>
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
              <p>Mark this lesson complete when you can explain the concept and evidence a small implementation.</p>
            </div>
            <button type="button" className={complete ? 'button button--done' : 'button'} onClick={toggleComplete}>{complete ? 'Completed ✓' : 'Mark complete'}</button>
          </section>
        </article>
      </main>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/resources" element={<ResourcesPage />} />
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
