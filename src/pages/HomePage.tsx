import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { ProgressBar } from '../components/Progress';
import { labsOf, lessonsOf, modulesOf, pathMinutes, paths, type Path } from '../data/curriculum';
import { readProgress, summarise, useProgress } from '../lib/progress';
import { formatMinutes, plural } from '../lib/text';

function PathCard({ path }: { path: Path }) {
  const { done } = useProgress(path.id);
  const summary = summarise(path, done);
  const cta = summary.status === 'not-started' ? 'Start path' : summary.status === 'complete' ? 'Review path' : 'Continue';
  const target = summary.status === 'in-progress' && summary.next ? summary.next.href : `/paths/${path.id}`;

  return (
    <article className="lp-card" style={{ ['--path-accent' as string]: path.accent }}>
      <div className="lp-card__main">
        <p className="lp-card__eyebrow">Learning path {path.number}</p>
        <p className="lp-card__meta">
          {path.level} · {plural(path.milestones.length, 'milestone')} · {plural(modulesOf(path).length, 'module')} · {plural(lessonsOf(path).length, 'lesson')} · {plural(labsOf(path).length, 'lab')} · about {formatMinutes(pathMinutes(path))}
        </p>
        <h2>
          <Link to={`/paths/${path.id}`}>{path.title}</Link>
        </h2>
        <p className="lp-card__audience">{path.audience}.</p>
        <p className="lp-card__outcome">{path.tagline}</p>
      </div>
      <div className="lp-card__side">
        {summary.status === 'not-started' ? (
          <p className="lp-card__status">Not started</p>
        ) : (
          <ProgressBar completed={summary.completed} total={summary.total} label={summary.status === 'complete' ? 'Complete' : 'In progress'} />
        )}
        {summary.status === 'in-progress' && summary.next && (
          <p className="lp-card__next">
            Up next: <span>{summary.next.title}</span>
          </p>
        )}
        <Link className="button" to={target}>
          {cta} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

function ContinueStrip() {
  const progress = paths.map((path) => ({ path, summary: summarise(path, readProgress(path.id)) }));
  const active = progress.find((item) => item.summary.status === 'in-progress');
  if (!active?.summary.next) return null;
  return (
    <section className="continue-strip" aria-label="Continue learning">
      <div>
        <p className="eyebrow">Continue where you left off</p>
        <h2>{active.summary.next.title}</h2>
        <p>
          {active.path.title} · {active.summary.next.kind === 'lab' ? 'Module lab' : 'Lesson'} in {active.summary.next.module.title}
        </p>
      </div>
      <Link className="button" to={active.summary.next.href}>Continue <span aria-hidden="true">→</span></Link>
    </section>
  );
}

export function HomePage() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const term = search.toLowerCase().trim();
    if (!term) return paths;
    return paths.filter((path) =>
      [path.title, path.summary, path.level, path.audience, ...path.outcomes, ...lessonsOf(path).map((item) => item.lesson.title), ...labsOf(path).map((item) => item.lab.title)]
        .join(' ')
        .toLowerCase()
        .includes(term),
    );
  }, [search]);

  return (
    <>
      <Header search={search} onSearch={setSearch} />
      <main>
        <section className="lp-hero">
          <div className="lp-hero__inner">
            <p className="eyebrow">Unind Learn</p>
            <h1>Learning paths</h1>
            <p className="lp-hero__lead">
              Each path is a route to one outcome: short lessons, a hands-on lab at the end of every module, and a mentor-reviewed project at the end of every milestone. Start at the top, or jump to any step.
            </p>
            <p className="lp-hero__count">
              {plural(paths.length, 'path')} · {paths.reduce((n, p) => n + lessonsOf(p).length, 0)} lessons · {paths.reduce((n, p) => n + labsOf(p).length, 0)} labs · progress saved on this device
            </p>
          </div>
        </section>

        <div className="lp-list section-pad">
          <ContinueStrip />
          {filtered.length ? (
            filtered.map((path) => <PathCard key={path.id} path={path} />)
          ) : (
            <div className="empty-state">
              <h3>No matching paths</h3>
              <p>Try a shorter search, such as a technology or a topic.</p>
              <button type="button" onClick={() => setSearch('')}>Clear search</button>
            </div>
          )}
          <section className="specialisations-callout" aria-labelledby="specialisations-callout-title">
            <div>
              <p className="eyebrow">Optional deep dives</p>
              <h2 id="specialisations-callout-title">Choose a specialist focus</h2>
              <p>Explore Azure Architecture &amp; Solutions or AI &amp; Agent Security alongside the four core learning paths. Switch focus whenever your goals change.</p>
            </div>
            <Link className="button" to="/specialisations">Explore specialisations <span aria-hidden="true">→</span></Link>
          </section>
        </div>
      </main>
    </>
  );
}
