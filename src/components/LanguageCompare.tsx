import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { comparisonLanguages, type ComparisonLanguage, type LanguageComparison } from '../data/curriculum';
import { rich } from '../lib/text';
import { CodeBlock, languageLabels } from './Examples';

const storageKey = 'lms-compare-language';
const changeEvent = 'lms-compare-language-change';

/** The fewest steps to run each snippet yourself. */
const runHints: Record<ComparisonLanguage, string> = {
  csharp: 'Run it: `dotnet new console -o TryIt`, replace `Program.cs` with this code, then `dotnet run`.',
  java: 'Run it: save as `Main.java`, then `java Main.java` (needs a JDK, Java 11 or later; Java is optional in this path).',
  python: 'Run it: save as `app.py`, then `python app.py` (`py app.py` on Windows).',
  javascript: 'Run it: save as `app.js` and run `node app.js`, or paste it into your browser’s DevTools Console (no install needed).',
};

const readChoice = (): ComparisonLanguage => {
  const saved = typeof localStorage === 'undefined' ? null : localStorage.getItem(storageKey);
  return comparisonLanguages.includes(saved as ComparisonLanguage) ? (saved as ComparisonLanguage) : 'csharp';
};

/**
 * One concept in C#, Java, Python and JavaScript, as tabs. The chosen language is remembered, so a
 * learner who picks Python sees Python first in every lesson.
 */
export function LanguageCompare({ comparison }: { comparison: LanguageComparison }) {
  const baseId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const available = comparisonLanguages.filter((language) => comparison.snippets.some((snippet) => snippet.language === language));
  const [choice, setChoice] = useState<ComparisonLanguage>(readChoice);
  const tabRefs = useRef<Partial<Record<ComparisonLanguage, HTMLButtonElement | null>>>({});
  const active = available.includes(choice) ? choice : available[0];
  const snippet = comparison.snippets.find((item) => item.language === active);

  useEffect(() => {
    const sync = () => setChoice(readChoice());
    window.addEventListener(changeEvent, sync);
    return () => window.removeEventListener(changeEvent, sync);
  }, []);

  const select = (language: ComparisonLanguage, focus = false) => {
    localStorage.setItem(storageKey, language);
    setChoice(language);
    window.dispatchEvent(new window.Event(changeEvent));
    if (focus) tabRefs.current[language]?.focus();
  };

  // Arrow keys move between tabs, as in the WAI-ARIA tabs pattern.
  const onKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const index = available.indexOf(active);
    const step = event.key === 'ArrowRight' ? 1 : -1;
    select(available[(index + step + available.length) % available.length], true);
  };

  return (
    <div className="compare">
      <p>{rich(comparison.intro)}</p>
      <div className="compare__frame">
        <div className="compare__tabs" role="tablist" aria-label="Choose a language">
          {available.map((language) => (
            <button
              key={language}
              ref={(element) => {
                tabRefs.current[language] = element;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${language}`}
              aria-selected={language === active}
              aria-controls={`${baseId}-panel`}
              tabIndex={language === active ? 0 : -1}
              className="compare__tab"
              onClick={() => select(language)}
              onKeyDown={onKey}
            >
              {languageLabels[language]}
            </button>
          ))}
        </div>
        <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${active}`}>
          {snippet && <CodeBlock language={snippet.language} source={snippet.source} />}
          <p className="compare__run">{rich(runHints[active])}</p>
          <div className="compare__output">
            <span>Output (the same in every language)</span>
            <pre>{comparison.output}</pre>
          </div>
        </div>
      </div>
      <h3>How the languages differ</h3>
      <ul>{comparison.differences.map((item) => <li key={item}>{rich(item)}</li>)}</ul>
    </div>
  );
}
