import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import type { LessonDiagram as Diagram } from '../data/curriculum';

type MermaidApi = typeof import('mermaid').default;
let mermaidReady: Promise<MermaidApi> | undefined;

/** Loads Mermaid only when a page shows a diagram, and configures it once with Unind colours. */
function loadMermaid() {
  mermaidReady ??= import('mermaid').then(({ default: mermaid }) => {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: 'base',
      fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
      themeVariables: {
        primaryColor: '#eef2fa',
        primaryBorderColor: '#142b5c',
        primaryTextColor: '#0f1d3d',
        lineColor: '#68738b',
        fontSize: '15px',
      },
      flowchart: { curve: 'basis', padding: 14, nodeSpacing: 36, rankSpacing: 56 },
    });
    return mermaid;
  });
  return mermaidReady;
}

type Tab = 'diagram' | 'code';

/**
 * A diagram in one frame, with Diagram and Code tabs in the top-right corner. The Code tab shows the
 * Mermaid source with Copy and Open in Mermaid Live actions.
 */
function MermaidFigure({ diagram }: { diagram: Extract<Diagram, { kind: 'mermaid' }> }) {
  const baseId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const renderId = `mmd-${baseId}`;
  const [tab, setTab] = useState<Tab>('diagram');
  const [svg, setSvg] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const tabRefs = { diagram: useRef<HTMLButtonElement>(null), code: useRef<HTMLButtonElement>(null) };

  useEffect(() => {
    let cancelled = false;
    setSvg('');
    setError('');
    loadMermaid()
      .then((mermaid) => mermaid.render(renderId, diagram.source))
      .then((result) => !cancelled && setSvg(result.svg))
      .catch((reason: unknown) => {
        if (cancelled) return;
        setError(String(reason));
        setTab('code');
      });
    return () => {
      cancelled = true;
    };
  }, [renderId, diagram.source]);

  const copy = async () => {
    await navigator.clipboard.writeText(diagram.source);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  // Arrow keys move between tabs, as in the WAI-ARIA tabs pattern.
  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const next: Tab = tab === 'diagram' ? 'code' : 'diagram';
    setTab(next);
    tabRefs[next].current?.focus();
  };

  const tabButton = (id: Tab, label: string) => (
    <button
      ref={tabRefs[id]}
      type="button"
      role="tab"
      id={`${baseId}-tab-${id}`}
      aria-selected={tab === id}
      aria-controls={`${baseId}-panel-${id}`}
      tabIndex={tab === id ? 0 : -1}
      className="diagram__tab"
      onClick={() => setTab(id)}
      onKeyDown={onTabKey}
    >
      {label}
    </button>
  );

  return (
    <figure className="diagram" aria-label={diagram.title}>
      <div className="diagram__bar">
        <span className="diagram__name">{diagram.title}</span>
        <div className="diagram__tabs" role="tablist" aria-label={`${diagram.title}: view`}>
          {tabButton('diagram', 'Diagram')}
          {tabButton('code', 'Code')}
        </div>
      </div>

      <div
        id={`${baseId}-panel-diagram`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-diagram`}
        hidden={tab !== 'diagram'}
        className="diagram__canvas"
      >
        {/* Mermaid output is sanitised by Mermaid itself (securityLevel: 'strict'). */}
        {svg ? (
          <div role="img" aria-label={`${diagram.title}. ${diagram.caption}`} dangerouslySetInnerHTML={{ __html: svg }} />
        ) : (
          <p className="diagram__status">{error ? 'This diagram could not be drawn. See the Code tab.' : 'Drawing diagram…'}</p>
        )}
      </div>

      <div
        id={`${baseId}-panel-code`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-code`}
        hidden={tab !== 'code'}
        className="diagram__code"
      >
        <div className="diagram__code-actions">
          <span>Mermaid</span>
          <a href="https://mermaid.live" target="_blank" rel="noreferrer">Open Mermaid Live ↗</a>
          <button type="button" onClick={copy}>{copied ? 'Copied ✓' : 'Copy'}</button>
        </div>
        <pre tabIndex={0}><code>{diagram.source}</code></pre>
      </div>

      <figcaption>{diagram.caption}</figcaption>
    </figure>
  );
}

export function LessonDiagram({ diagram }: { diagram: Diagram }) {
  if (diagram.kind === 'mermaid') return <MermaidFigure diagram={diagram} />;
  return (
    <figure className="diagram" aria-label={diagram.title}>
      <div className="diagram__bar">
        <span className="diagram__name">{diagram.title}</span>
      </div>
      <div className="diagram__canvas">
        <img src={diagram.url} alt={`${diagram.title}. ${diagram.caption}`} loading="lazy" />
      </div>
      <figcaption>{diagram.caption}</figcaption>
    </figure>
  );
}
