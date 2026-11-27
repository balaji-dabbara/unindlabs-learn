import { Link } from 'react-router-dom';
import type { Path } from '../data/curriculum';

export function PathCard({ path }: { path: Path }) {
  const lessonCount = path.modules.reduce((count, module) => count + module.lessons.length, 0);

  return (
    <article className="path-card">
      <div className="path-card__marker" style={{ backgroundColor: path.accent }} />
      <div className="path-card__body">
        <div className="path-card__meta">
          <span>Path {path.number}</span>
          <span>{path.level}</span>
        </div>
        <h3>{path.title}</h3>
        <p>{path.description}</p>
        <div className="path-card__footer">
          <span>{path.modules.length} modules · {lessonCount} lessons</span>
          <Link to={`/paths/${path.id}`} aria-label={`View ${path.title}`}>
            View path <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
