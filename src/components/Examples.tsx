import { useState } from 'react';
import type { CodeLanguage, LessonExample } from '../data/curriculum';
import { rich } from '../lib/text';

export const languageLabels: Record<CodeLanguage, string> = {
  csharp: 'C#',
  java: 'Java',
  python: 'Python',
  sql: 'SQL',
  html: 'HTML',
  css: 'CSS',
  javascript: 'JavaScript',
  json: 'JSON',
  http: 'HTTP',
  bash: 'Terminal',
  yaml: 'YAML',
  markdown: 'Markdown',
  text: 'Example',
};

export function CodeBlock({ language, source }: { language: CodeLanguage; source: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(source);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="code-block">
      <div className="code-block__bar">
        <span>{languageLabels[language]}</span>
        <button type="button" onClick={copy} aria-label={`Copy ${languageLabels[language]} code`}>
          {copied ? 'Copied ✓' : 'Copy'}
        </button>
      </div>
      <pre tabIndex={0}><code className={`language-${language}`}>{source}</code></pre>
    </div>
  );
}

/** Real-world examples for a lesson: products and platforms people know, with code where it helps. */
export function Examples({ examples }: { examples: LessonExample[] }) {
  return (
    <>
      <p className="examples__note">Real products are simplified here to show the idea; their actual systems are more complex.</p>
      <div className="examples">
        {examples.map((example) => (
          <article className="example" key={example.title}>
            <h3>{example.title}</h3>
            <p>{rich(example.text)}</p>
            {example.code && <CodeBlock language={example.code.language} source={example.code.source} />}
            {example.code?.run?.length ? (
              <div className="try-steps">
                <p>Try it yourself</p>
                <ol>{example.code.run.map((step) => <li key={step}>{rich(step)}</li>)}</ol>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </>
  );
}
