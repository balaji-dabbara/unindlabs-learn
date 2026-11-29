import { Link, Navigate, useParams } from 'react-router-dom';
import { Header } from '../components/Header';
import { Examples } from '../components/Examples';
import { Explore } from '../components/Explore';
import { LanguageCompare } from '../components/LanguageCompare';
import { LessonDiagram } from '../components/LessonDiagram';
import { ModuleNav, RouteBlock, Toc } from '../components/Route';
import { moduleMinutes, type Path } from '../data/curriculum';
import { stepsOf, useProgress } from '../lib/progress';
import { formatMinutes, lowerFirst, rich } from '../lib/text';

export function LessonPage({ path }: { path: Path }) {
  const { lessonId } = useParams();
  const { done, set } = useProgress(path.id);
  const step = stepsOf(path).find((item) => item.kind === 'lesson' && item.id === lessonId);

  if (!step || step.kind !== 'lesson') return <Navigate to={`/paths/${path.id}`} replace />;

  const { item: lesson, module, milestone } = step;
  const milestoneNumber = path.milestones.indexOf(milestone) + 1;
  const position = module.lessons.indexOf(lesson);
  const complete = done.includes(lesson.id);

  const toc = [
    { id: 'learn', label: 'What you’ll learn' },
    ...(lesson.diagram ? [{ id: 'diagram', label: 'Diagram' }] : []),
    ...(lesson.content.compare ? [{ id: 'compare', label: 'Across languages' }] : []),
    ...(lesson.content.examples?.length ? [{ id: 'examples', label: 'In the real world' }] : []),
    { id: 'try', label: 'Try it' },
    { id: 'mistakes', label: 'Common mistakes' },
    { id: 'check', label: 'Check your understanding' },
    { id: 'sources', label: 'Official sources' },
    ...(lesson.content.explore ? [{ id: 'explore', label: 'Explore further' }] : []),
    { id: 'lab', label: 'Module lab' },
    { id: 'keep-going', label: 'Keep going' },
  ];

  return (
    <>
      <Header />
      <main className="lesson-layout">
        <ModuleNav path={path} milestone={milestone} activeId={lesson.id} done={done} />

        <article className="lesson-content">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Learn</Link><span>/</span><Link to={`/paths/${path.id}`}>{path.shortTitle}</Link><span>/</span><Link to={`/paths/${path.id}#${milestone.id}`}>Milestone {milestoneNumber}</Link><span>/</span><span>{module.title}</span>
          </nav>
          <p className="eyebrow">{module.title} · Lesson {position + 1} of {module.lessons.length}</p>
          <h1>{lesson.title}</h1>
          <p className="lesson-meta">
            {formatMinutes(lesson.content.minutes)} · {path.level} · {complete ? 'Completed ✓' : 'Not completed yet'} · Milestone {milestoneNumber}: {lowerFirst(milestone.goal)}
          </p>
          {lesson.content.leadIn && (
            <p className="lead-in"><span>Where this fits</span> {rich(lesson.content.leadIn)}</p>
          )}
          {module.intro &&
            (position === 0 ? (
              <section className="module-intro" aria-labelledby="module-intro-heading">
                <p className="module-intro__label">Module introduction</p>
                <h2 id="module-intro-heading">{module.title}</h2>
                <p>{rich(module.intro)}</p>
                <p className="module-intro__meta">
                  {module.lessons.length} lessons and a hands-on lab · about {formatMinutes(moduleMinutes(module))}
                </p>
              </section>
            ) : (
              <details className="module-intro module-intro--compact">
                <summary>About this module: {module.title}</summary>
                <p>{rich(module.intro)}</p>
              </details>
            ))}
          <p className="lesson-summary">{rich(lesson.content.overview)}</p>

          <section className="lesson-section" id="learn">
            <h2>What you’ll learn</h2>
            <ul>{lesson.content.concepts.map((item) => <li key={item}>{rich(item)}</li>)}</ul>
          </section>

          {lesson.diagram && (
            <section className="lesson-section" id="diagram">
              <h2>Diagram</h2>
              <LessonDiagram diagram={lesson.diagram} />
            </section>
          )}

          {lesson.content.compare && (
            <section className="lesson-section" id="compare">
              <h2>Across languages</h2>
              <LanguageCompare comparison={lesson.content.compare} />
            </section>
          )}

          {lesson.content.examples?.length ? (
            <section className="lesson-section" id="examples">
              <h2>In the real world</h2>
              <Examples examples={lesson.content.examples} />
            </section>
          ) : null}

          <section className="lesson-section" id="try">
            <h2>Try it</h2>
            <div className="callout callout--tip">
              <span>Practice</span>
              <p>{rich(lesson.content.practice)}</p>
            </div>
          </section>

          <section className="lesson-section" id="mistakes">
            <h2>Common mistakes</h2>
            <div className="callout callout--note">
              <ul>{lesson.content.pitfalls.map((item) => <li key={item}>{rich(item)}</li>)}</ul>
            </div>
          </section>

          <section className="lesson-section" id="check">
            <h2>Check your understanding</h2>
            <ol className="check-questions">{lesson.content.check.map((item) => <li key={item}>{rich(item)}</li>)}</ol>
          </section>

          <section className="lesson-section" id="sources">
            <h2>Learn more from official sources</h2>
            <ul className="reference-list">
              {lesson.content.references.map(([title, url]) => (
                <li key={url}><a href={url} target="_blank" rel="noreferrer">{title} <span aria-hidden="true">↗</span></a></li>
              ))}
            </ul>
          </section>

          {lesson.content.explore && (
            <section className="lesson-section" id="explore">
              <h2>Explore further</h2>
              <Explore explore={lesson.content.explore} />
            </section>
          )}

          <section className="lesson-section" id="lab">
            <h2>Apply it in the module lab</h2>
            <div className="activity-card">
              <span>Module lab</span>
              <h3>{module.lab.title}</h3>
              <p>{rich(module.lab.brief)}</p>
              <Link className="text-link" to={`/paths/${path.id}/labs/${module.id}`}>Open the lab →</Link>
            </div>
          </section>

          <section className="checkpoint">
            <div>
              <span>Checkpoint</span>
              <h2>Ready to continue?</h2>
              <p>Mark this lesson complete when you can answer the check questions and have done the practice step.</p>
            </div>
            <button type="button" className={complete ? 'button button--done' : 'button'} onClick={() => set(lesson.id, !complete)}>
              {complete ? 'Completed ✓' : 'Mark complete'}
            </button>
          </section>

          <RouteBlock path={path} current={step} done={done} />
        </article>

        <Toc items={toc} />
      </main>
    </>
  );
}
