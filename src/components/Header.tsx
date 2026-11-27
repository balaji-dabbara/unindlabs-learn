import { Link, NavLink } from 'react-router-dom';

export function Header({ search, onSearch }: { search: string; onSearch: (value: string) => void }) {
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <Link className="brand" to="/" aria-label="UNIND LMS home">
          <img src="/icon-192.png" alt="" width="36" height="36" />
          <span>UNIND</span>
        </Link>

        <nav className="topnav" aria-label="Primary navigation">
          <NavLink to="/" end>Browse paths</NavLink>
          <NavLink to="/?view=resources">Resources</NavLink>
        </nav>

        <label className="search">
          <span className="visually-hidden">Search learning paths</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
            <path d="m21 21-4.35-4.35m1.35-5.15a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search"
            type="search"
          />
        </label>

        <button className="avatar" type="button" aria-label="Open learner menu">L</button>
      </div>
    </header>
  );
}
