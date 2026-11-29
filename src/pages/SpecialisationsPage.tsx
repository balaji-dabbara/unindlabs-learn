import { useEffect, useState } from 'react';
import { Header } from '../components/Header';
import { specialisations, type Specialisation } from '../data/specialisations';

const storageKey = 'unind-specialisations-v1';
type TrackProgress = Record<string, string[]>;

function readTrackProgress(): TrackProgress {
  try {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return {};
    const parsed: unknown = JSON.parse(stored);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return Object.fromEntries(
      Object.entries(parsed).filter((entry): entry is [string, string[]] =>
        Array.isArray(entry[1]) && entry[1].every((id) => typeof id === 'string'),
      ),
    );
  } catch {
    return {};
  }
}

function TrackCard({
  track,
  completed,
  onToggle,
}: {
  track: Specialisation;
  completed: string[];
  onToggle: (moduleId: string) => void;
}) {
  const completedCount = track.modules.filter((module) => completed.includes(module.id)).length;
  const nextModule = track.modules.find((module) => !completed.includes(module.id));
  const progressPercent = Math.round((completedCount / track.modules.length) * 100);

  return (
    <article className="specialisation-card" id={track.id}>
      <header className="specialisation-card__header">
        <p className="eyebrow">{track.eyebrow}</p>
        <h2>{track.title}</h2>
        <p>{track.summary}</p>
        <p className="specialisation-card__audience"><strong>Who it’s for:</strong> {track.audience}</p>
      </header>

      <section className="specialisation-card__progress" aria-label={`${track.title} progress`}>
        <div><strong>{completedCount} of {track.modules.length} milestones complete</strong><span>{progressPercent}%</span></div>
        <div className="progress__track" role="progressbar" aria-label={`${track.title} progress`} aria-valuemin={0} aria-valuemax={track.modules.length} aria-valuenow={completedCount}>
          <span style={{ width: `${progressPercent}%` }} />
        </div>
        <p>{nextModule ? `Up next: ${nextModule.title}` : 'Specialisation complete — revisit any milestone whenever you like.'}</p>
      </section>

      <div className="specialisation-card__body">
        <div className="specialisation-card__columns">
          <section>
            <h3>Before you start</h3>
            <ul>{track.prerequisites.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section>
            <h3>By the end, you can</h3>
            <ul>{track.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        </div>

        <section className="specialisation-modules" aria-label={`${track.title} milestones`}>
          <h3>Milestones and practice</h3>
          <ol>
            {track.modules.map((module, index) => {
              const isComplete = completed.includes(module.id);
              const canComplete = index === 0 || completed.includes(track.modules[index - 1].id);
              return (
                <li className={isComplete ? 'is-complete' : ''} key={module.id}>
                  <div className="specialisation-module__heading">
                    <span className="specialisation-module__number">{String(index + 1).padStart(2, '0')}</span>
                    <div><h4>{module.title}</h4>{index === track.modules.length - 1 && <span className="chip chip--accent">Capstone</span>}</div>
                    <button className="specialisation-module__toggle" type="button" aria-pressed={isComplete} disabled={!isComplete && !canComplete} onClick={() => onToggle(module.id)}>
                      {isComplete ? 'Completed ✓' : 'Mark complete'}
                    </button>
                  </div>
                  <p><strong>Focus:</strong> {module.focus}</p>
                  <p><strong>Practice:</strong> {module.practice}</p>
                  <p><strong>Evidence:</strong> {module.evidence}</p>
                  {!canComplete && !isComplete && <small className="specialisation-module__hint">Complete the previous milestone to unlock this one.</small>}
                </li>
              );
            })}
          </ol>
        </section>

        <section className="specialisation-references">
          <h3>Official frameworks and references</h3>
          <ul>{track.references.map((reference) => <li key={reference.url}><a href={reference.url} target="_blank" rel="noopener noreferrer">{reference.title} <span aria-hidden="true">↗</span></a></li>)}</ul>
        </section>
      </div>
    </article>
  );
}

export function SpecialisationsPage() {
  const [progress, setProgress] = useState<TrackProgress>(readTrackProgress);

  useEffect(() => {
    document.title = 'Specialisations | Unind Learn';
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch {
      // Progress remains available for this visit if browser storage is disabled.
    }
  }, [progress]);

  const toggleModule = (trackId: string, moduleId: string) => {
    setProgress((current) => {
      const completed = current[trackId] ?? [];
      const track = specialisations.find((item) => item.id === trackId);
      const moduleIndex = track?.modules.findIndex((item) => item.id === moduleId) ?? -1;
      if (moduleIndex < 0) return current;
      return {
        ...current,
        [trackId]: completed.includes(moduleId)
          ? completed.filter((id) => !track?.modules.slice(moduleIndex).some((module) => module.id === id))
          : [...completed, moduleId],
      };
    });
  };

  return (
    <>
      <Header />
      <main>
        <section className="specialisations-hero">
          <div>
            <p className="eyebrow">Optional deep dives · switch focus anytime</p>
            <h1>Specialist learning tracks</h1>
            <p>Go deeper in Azure solution architecture or defensive AI and agent security. These optional tracks sit alongside the four academy paths; they do not replace or reorder them.</p>
            <p className="specialisations-hero__note">Choose a focus, work through its milestones, then switch tracks whenever your goals change. Progress is saved separately for each track on this device.</p>
          </div>
        </section>
        <div className="specialisations-page">
          <nav className="specialisations-switch" aria-label="Choose a specialisation">
            {specialisations.map((track) => <a key={track.id} href={`#${track.id}`}>{track.title} <span aria-hidden="true">↓</span></a>)}
          </nav>
          <div className="specialisations-list">
            {specialisations.map((track) => (
              <TrackCard key={track.id} track={track} completed={progress[track.id] ?? []} onToggle={(moduleId) => toggleModule(track.id, moduleId)} />
            ))}
          </div>
          <p className="specialisations-safety">Security practice is defensive and should use fictional scenarios, synthetic data and systems you own or are explicitly authorised to assess. No live third-party testing is part of these tracks.</p>
        </div>
      </main>
    </>
  );
}
