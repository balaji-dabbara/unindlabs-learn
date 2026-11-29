import type { LessonExplore } from '../data/curriculum';
import { rich } from '../lib/text';

/** "Explore further": words to search for, a short comparison table and further reading. */
export function Explore({ explore }: { explore: LessonExplore }) {
  return (
    <div className="explore">
      {explore.table && (
        <div className="explore__table" role="region" aria-label={explore.table.caption} tabIndex={0}>
          <table>
            <caption>{explore.table.caption}</caption>
            <thead>
              <tr>{explore.table.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
            </thead>
            <tbody>
              {explore.table.rows.map((row) => (
                <tr key={row.join('|')}>
                  {row.map((cell, index) => (index === 0 ? <th key={index} scope="row">{rich(cell)}</th> : <td key={index}>{rich(cell)}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="explore__terms">
        <h3>Words to search for</h3>
        <p>Search for these to go deeper on your own, or ask your AI assistant to explain one with an example.</p>
        <ul>{explore.terms.map((term) => <li key={term}>{term}</li>)}</ul>
      </div>
      <div className="explore__links">
        <h3>Further reading</h3>
        <ul className="reference-list">
          {explore.links.map(([title, url]) => (
            <li key={url}><a href={url} target="_blank" rel="noreferrer">{title} <span aria-hidden="true">↗</span></a></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
