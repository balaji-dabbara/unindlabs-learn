import { Header } from '../components/Header';

function ResourceLink({ title, provider, url, description }: { title: string; provider: string; url: string; description: string }) {
  return (
    <a className="resource-card" href={url} target="_blank" rel="noreferrer">
      <span className="resource-card__provider">{provider}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="resource-card__link">Visit resource <span aria-hidden="true">↗</span></span>
    </a>
  );
}

export function ResourcesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="resources-hero">
          <div>
            <p className="eyebrow">Curated learning</p>
            <h1>External learning sources</h1>
            <p>Official learning resources selected to support the four Unind learning paths. Every lesson also links to the official documentation for its topic.</p>
          </div>
        </section>
        <section className="resources section-pad">
          <div className="resource-grid">
            <ResourceLink title="Microsoft Learn" provider="Microsoft" url="https://learn.microsoft.com/en-us/training/browse/" description="Official role-based training, modules and practical learning paths." />
            <ResourceLink title="OpenAI API docs" provider="OpenAI" url="https://developers.openai.com/api/docs" description="Official API patterns and implementation guidance." />
            <ResourceLink title="Claude Academy" provider="Anthropic" url="https://academy.claude.com/" description="Practical prompt, workflow and AI-assisted learning content." />
            <ResourceLink title="Mermaid Live" provider="Mermaid" url="https://mermaid.live" description="Open and edit any lesson diagram from its Mermaid source." />
          </div>
        </section>
      </main>
    </>
  );
}
