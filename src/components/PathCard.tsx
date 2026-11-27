import { Link } from 'react-router-dom';
import { lessonsOf, type Path } from '../data/curriculum';

export function PathCard({ path }: { path: Path }) {
  const lessonCount = lessonsOf(path).length;

  return (
    <article className="path-card">
      <div className="path-card__marker" style={{ backgroundColor: path.accent }} />
      <div className="path-card__body">
        <div className="path-card__meta">
          <span>Path {path.number}</span>
          <span>{path.level}</span>
        </div>
        <h3>{path.title}</h3>
        <p>{path.tagline}</p>
        <div className="path-card__footer">
          <span>{path.milestones.length} milestones · {lessonCount} lessons</span>
          <Link to={`/paths/${path.id}`} aria-label={`View ${path.title}`}>
            View path <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
