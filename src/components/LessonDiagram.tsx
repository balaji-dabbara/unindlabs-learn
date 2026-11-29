import { useEffect, useId, useState } from 'react';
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

function MermaidFigure({ diagram }: { diagram: Extract<Diagram, { kind: 'mermaid' }> }) {
  const id = `mmd-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const [svg, setSvg] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setSvg('');
    setError('');
    loadMermaid()
      .then((mermaid) => mermaid.render(id, diagram.source))
      .then((result) => !cancelled && setSvg(result.svg))
      .catch((reason: unknown) => !cancelled && setError(String(reason)));
    return () => {
      cancelled = true;
    };
  }, [id, diagram.source]);

  const copy = async () => {
    await navigator.clipboard.writeText(diagram.source);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <figure className="diagram" aria-label={diagram.title}>
      {/* Mermaid output is sanitised by Mermaid itself (securityLevel: 'strict'). */}
      {svg ? (
        <div className="diagram__canvas" role="img" aria-label={`${diagram.title}. ${diagram.caption}`} dangerouslySetInnerHTML={{ __html: svg }} />
      ) : (
        <div className="diagram__canvas diagram__canvas--loading">{error ? 'This diagram could not be drawn. Its source is below.' : 'Drawing diagram…'}</div>
      )}
      <figcaption>
        <strong>{diagram.title}.</strong> {diagram.caption}
      </figcaption>
      <details className="diagram__source" open={Boolean(error)}>
        <summary>Diagram source (Mermaid)</summary>
        <p>Paste it into <a href="https://mermaid.live" target="_blank" rel="noreferrer">Mermaid Live</a>, GitHub, Notion or any Mermaid-aware tool.</p>
        <pre><code>{diagram.source}</code></pre>
        <button type="button" className="diagram__copy" onClick={copy}>{copied ? 'Copied ✓' : 'Copy source'}</button>
      </details>
    </figure>
  );
}

export function LessonDiagram({ diagram }: { diagram: Diagram }) {
  if (diagram.kind === 'mermaid') return <MermaidFigure diagram={diagram} />;
  return (
    <figure className="diagram">
      <div className="diagram__canvas">
        <img src={diagram.url} alt={`${diagram.title}. ${diagram.caption}`} loading="lazy" />
      </div>
      <figcaption>
        <strong>{diagram.title}.</strong> {diagram.caption}
      </figcaption>
    </figure>
  );
}
