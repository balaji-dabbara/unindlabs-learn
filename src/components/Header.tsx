import { Link, NavLink } from 'react-router-dom';

/** Site header with the official Unind Labs horizontal logo, shared with unindlabs.com. */
export function Header({ search, onSearch }: { search?: string; onSearch?: (value: string) => void }) {
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <Link className="brand" to="/" aria-label="Unind Learn home">
          <img src="/brand/unind-horizontal-color.svg" alt="Unind Labs" width="146" height="34" />
          <span className="brand__product">Learn</span>
        </Link>

        <nav className="topnav" aria-label="Primary navigation">
          <NavLink to="/" end>Learning paths</NavLink>
            <NavLink to="/resources">Resources</NavLink>
            <NavLink to="/specialisations">Specialisations</NavLink>
          <a href="https://unindlabs.com/" target="_blank" rel="noreferrer">unindlabs.com <span aria-hidden="true">↗</span></a>
        </nav>

        {onSearch && (
          <label className="search">
            <span className="visually-hidden">Search learning paths</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
              <path d="m21 21-4.35-4.35m1.35-5.15a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search paths, lessons and labs" type="search" />
          </label>
        )}
      </div>
    </header>
  );
}
