import { useEffect, useMemo, useState } from 'react';
import { Header } from '../components/Header';
import {
  featuredCollections,
  learningPaths,
  resourceCategories,
  resourceLevels,
  resourceTechnologies,
  resourceTypes,
  resources,
  weeklyChallenges,
  type HubResource,
  type ResourceLevel,
} from '../data/aiLearningHub';

const storageKey = 'unind-ai-learning-hub-v1';
type HubProgress = { favourites: string[]; completed: string[]; notes: Record<string, string> };
type SortMode = 'recommended' | 'popular' | 'beginner' | 'recent' | 'rating';
const levelOrder: Record<ResourceLevel, number> = {
  Beginner: 0,
  Intermediate: 1,
  Advanced: 2,
  Expert: 3,
};

function readProgress(): HubProgress {
  try {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return { favourites: [], completed: [], notes: {} };
    const parsed = JSON.parse(stored) as Partial<HubProgress>;
    return {
      favourites: Array.isArray(parsed.favourites) ? parsed.favourites : [],
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
    };
  } catch {
    return { favourites: [], completed: [], notes: {} };
  }
}

function ResourceCard({
  item,
  favourite,
  completed,
  note,
  relatedResources,
  onFavourite,
  onCompleted,
  onNote,
}: {
  item: HubResource;
  favourite: boolean;
  completed: boolean;
  note: string;
  relatedResources: HubResource[];
  onFavourite: () => void;
  onCompleted: () => void;
  onNote: (value: string) => void;
}) {
  return (
    <article className={`hub-card${completed ? ' hub-card--complete' : ''}`}>
      <div className="hub-card__topline">
        <span className="chip">{item.resourceType}</span>
        {item.featured && <span className="chip chip--accent">Featured</span>}
        {completed && <span className="chip chip--done">Completed</span>}
      </div>
      <p className="hub-card__provider">{item.provider}</p>
      <h3>{item.title}</h3>
      <p className="hub-card__description">{item.description}</p>
      <div className="hub-card__meta">
        <span className={`hub-level hub-level--${item.level.toLowerCase()}`}>{item.level}</span>
        <span>{item.category}</span>
      </div>
      <ul className="hub-tags" aria-label={`${item.title} tags`}>
        {item.technology.map((value) => <li key={value}>{value}</li>)}
        {item.tags.slice(0, 3).map((value) => <li key={value}>{value}</li>)}
      </ul>
      <div className="hub-card__footer">
        {item.url ? (
          <a className="hub-card__visit" href={item.url} target="_blank" rel="noopener noreferrer">
            Visit resource <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <span className="hub-card__idea">Project idea · no external link</span>
        )}
        <button
          className={`hub-icon-button${favourite ? ' is-active' : ''}`}
          type="button"
          aria-label={`${favourite ? 'Remove' : 'Add'} ${item.title} ${favourite ? 'from' : 'to'} favourites`}
          aria-pressed={favourite}
          onClick={onFavourite}
        >
          <span aria-hidden="true">{favourite ? '★' : '☆'}</span> Save
        </button>
      </div>
      <details className="hub-card__details">
        <summary>Learning tools and notes</summary>
        <div className="hub-card__extra">
          <dl>
            <div><dt>Cost</dt><dd>{item.cost}</dd></div>
            <div><dt>Duration</dt><dd>{item.duration ?? 'Self-paced or varies by resource'}</dd></div>
            <div><dt>Rating</dt><dd>{item.rating === null ? 'Not rated by learners yet' : `${item.rating.toFixed(1)} / 5`}</dd></div>
            <div><dt>Added</dt><dd><time dateTime={item.lastUpdated}>{item.lastUpdated}</time></dd></div>
            {item.githubUrl && <div><dt>Repository</dt><dd><a href={item.githubUrl} target="_blank" rel="noopener noreferrer">Open GitHub repository ↗</a></dd></div>}
          </dl>
          {relatedResources.length > 0 && <div className="hub-related"><strong>Related resources</strong><ul>{relatedResources.map((related) => <li key={related.id}><a href={related.url ?? '#projects'} target={related.url ? '_blank' : undefined} rel={related.url ? 'noopener noreferrer' : undefined}>{related.title}{related.url && <span aria-hidden="true"> ↗</span>}</a><span>{related.level}</span></li>)}</ul></div>}
          <label className="hub-note">
            <span>Personal note</span>
            <textarea value={note} onChange={(event) => onNote(event.target.value)} placeholder="Add a reminder or a question for later" rows={3} />
          </label>
          <button className={`button${completed ? ' button--done' : ''}`} type="button" onClick={onCompleted}>
            {completed ? 'Mark as not completed' : 'Mark completed'}
          </button>
          <p className="hub-card__disclaimer">Resource details and availability can change. Check the provider’s current terms before use.</p>
        </div>
      </details>
    </article>
  );
}

export function ResourcesPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [level, setLevel] = useState('');
  const [technology, setTechnology] = useState('');
  const [type, setType] = useState('');
  const [tag, setTag] = useState('');
  const [sort, setSort] = useState<SortMode>('recommended');
  const [favouritesOnly, setFavouritesOnly] = useState(false);
  const [progress, setProgress] = useState<HubProgress>(readProgress);
  const [openPaths, setOpenPaths] = useState<string[]>([]);

  useEffect(() => {
    document.title = 'AI Learning Hub | Free AI Learning Resources | Unind Learn';
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.name = 'description';
      document.head.append(description);
    }
    description.content = 'Search free AI learning resources, courses, open-source projects and hands-on ideas across machine learning, generative AI, LLMs, RAG, agents and MLOps.';
    let keywords = document.querySelector<HTMLMetaElement>('meta[name="keywords"]');
    if (!keywords) {
      keywords = document.createElement('meta');
      keywords.name = 'keywords';
      document.head.append(keywords);
    }
    keywords.content = 'AI Learning, Generative AI, LLM, RAG, Agentic AI, AI Agents, Machine Learning, Deep Learning, Open Source AI, Semantic Kernel, AutoGen, LangGraph, CrewAI, Ollama, Hugging Face, Azure AI, Microsoft AI';
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch {
      // The hub remains usable when browser storage is disabled or full.
    }
  }, [progress]);

  const allTags = useMemo(() => [...new Set(resources.flatMap((item) => item.tags))].sort(), []);
  const filteredResources = useMemo(() => {
    const term = query.trim().toLowerCase();
    const filtered = resources.filter((item) => {
      const searchable = [item.title, item.description, item.provider, item.category, item.level, item.resourceType, item.learningPath, ...item.technology, ...item.tags].join(' ').toLowerCase();
      return (!term || searchable.includes(term))
        && (!category || item.category === category)
        && (!level || item.level === level)
        && (!technology || item.technology.includes(technology))
        && (!type || item.resourceType === type)
        && (!tag || item.tags.includes(tag))
        && (!favouritesOnly || progress.favourites.includes(item.id));
    });
    return filtered.sort((a, b) => {
      if (sort === 'popular') return (b.popularity ?? -1) - (a.popularity ?? -1) || Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title);
      if (sort === 'beginner') return levelOrder[a.level] - levelOrder[b.level] || Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title);
      if (sort === 'recent') return b.lastUpdated.localeCompare(a.lastUpdated) || Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title);
      if (sort === 'rating') return (b.rating ?? -1) - (a.rating ?? -1) || Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title);
      return Number(b.featured) - Number(a.featured)
        || (b.popularity ?? -1) - (a.popularity ?? -1)
        || levelOrder[a.level] - levelOrder[b.level]
        || b.lastUpdated.localeCompare(a.lastUpdated)
        || (b.rating ?? -1) - (a.rating ?? -1)
        || a.title.localeCompare(b.title);
    });
  }, [category, favouritesOnly, level, progress.favourites, query, sort, tag, technology, type]);

  const recentlyAdded = [...resources].sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated)).slice(0, 4);
  const recommendedSequence: string[] = [
    ...learningPaths.flatMap((path) => [...path.resourceIds]),
    ...resources.filter((item) => item.category === 'Project Ideas').map((item) => item.id),
  ];
  const recommendedNext = recommendedSequence
    .map((id) => resources.find((item) => item.id === id))
    .find((item): item is HubResource => item !== undefined && !progress.completed.includes(item.id));
  const hasPopularityData = resources.some((item) => item.popularity !== null);
  const hasRatingData = resources.some((item) => item.rating !== null);
  const completedCount = progress.completed.length;
  const completionPercent = Math.round((completedCount / resources.length) * 100);
  const clearFilters = () => {
    setQuery(''); setCategory(''); setLevel(''); setTechnology(''); setType(''); setTag(''); setFavouritesOnly(false);
  };
  const toggleProgress = (key: 'favourites' | 'completed', id: string) => {
    setProgress((current) => ({
      ...current,
      [key]: current[key].includes(id) ? current[key].filter((value) => value !== id) : [...current[key], id],
    }));
  };
  const togglePath = (id: string) => setOpenPaths((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  const resourcesById = new Map(resources.map((item) => [item.id, item]));
  const filtersActive = Boolean(query || category || level || technology || type || tag || favouritesOnly);

  return (
    <>
      <Header />
      <main>
        <section className="resources-hero">
          <div>
            <p className="eyebrow">Explore · Practise · Build</p>
            <h1>AI Learning Hub</h1>
            <p>Free AI Learning Resources, Open Source Projects, Hands-on Labs, and Engineering Learning Paths</p>
            <div className="hub-hero__facts" aria-label="Hub contents">
              <span><strong>{resources.length}</strong> curated resources and project ideas</span>
              <span><strong>{learningPaths.length}</strong> guided roadmaps</span>
              <span><strong>{resourceLevels.length}</strong> experience levels</span>
            </div>
          </div>
        </section>

        <div className="hub-page">
          <section className="hub-feature-bar" aria-label="Learning progress">
            <div className="hub-progress-card">
              <div className="hub-progress-card__copy"><span className="eyebrow">Your learning</span><strong>{completedCount} of {resources.length} completed</strong></div>
              <div className="progress__track" role="progressbar" aria-label="AI Learning Hub completion" aria-valuemin={0} aria-valuemax={resources.length} aria-valuenow={completedCount}><span style={{ width: `${completionPercent}%` }} /></div>
            </div>
            <button className={`hub-filter-toggle${favouritesOnly ? ' is-active' : ''}`} type="button" aria-pressed={favouritesOnly} onClick={() => setFavouritesOnly((current) => !current)}>
              <span aria-hidden="true">★</span> {favouritesOnly ? 'Showing favourites' : `Favourites (${progress.favourites.length})`}
            </button>
            <label className="hub-sort">Sort
              <select value={sort} onChange={(event) => setSort(event.target.value as SortMode)}>
                <option value="recommended">Recommended</option>
                <option value="popular" disabled={!hasPopularityData}>Most popular{!hasPopularityData ? ' (no data yet)' : ''}</option>
                <option value="beginner">Beginner friendly</option>
                <option value="recent">Recently added</option>
                <option value="rating" disabled={!hasRatingData}>Highest rated{!hasRatingData ? ' (no ratings yet)' : ''}</option>
              </select>
            </label>
          </section>

          <section className="hub-next" aria-labelledby="hub-next-title">
            <div><p className="eyebrow">A sensible next step</p><h2 id="hub-next-title">Recommended next resource</h2><p>{recommendedNext ? 'Continue through the guided roadmaps in sequence. Your completed items are skipped automatically.' : 'You have marked every hub resource as complete. Choose a new topic to keep exploring.'}</p></div>
            {recommendedNext ? <article className="hub-next-card"><div><span className={`hub-level hub-level--${recommendedNext.level.toLowerCase()}`}>{recommendedNext.level}</span><span>{recommendedNext.category}</span></div><h3>{recommendedNext.title}</h3><p>{recommendedNext.description}</p><a className="hub-card__visit" href={recommendedNext.url ?? '#projects'} target={recommendedNext.url ? '_blank' : undefined} rel={recommendedNext.url ? 'noopener noreferrer' : undefined}>Open recommended resource <span aria-hidden="true">{recommendedNext.url ? '↗' : '↓'}</span></a></article> : <p className="hub-next-complete" role="status">All resources completed — well done.</p>}
          </section>

          <section className="hub-paths" aria-labelledby="hub-paths-title">
            <div className="hub-section-heading"><div><p className="eyebrow">Guided roadmaps</p><h2 id="hub-paths-title">Choose a learning path</h2><p>Follow a curated sequence or open a path to see its recommended resources.</p></div></div>
            <div className="hub-path-grid">
              {learningPaths.map((path, index) => {
                const pathResources = path.resourceIds.map((id) => resourcesById.get(id)).filter((item): item is HubResource => Boolean(item));
                const isOpen = openPaths.includes(path.id);
                return (
                  <article className={`hub-path-card${isOpen ? ' is-open' : ''}`} key={path.id}>
                    <button className="hub-path-card__toggle" type="button" aria-expanded={isOpen} aria-controls={`path-resources-${path.id}`} onClick={() => togglePath(path.id)}>
                      <span className="hub-path-card__number">0{index + 1}</span><span className="hub-path-card__title"><strong>{path.title}</strong><small>{pathResources.length} resources</small></span><span className="hub-path-card__chevron" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                    </button>
                    <p>{path.summary}</p>
                    {isOpen && <ul id={`path-resources-${path.id}`} className="hub-path-card__resources">{pathResources.map((item) => <li key={item.id}><a href={item.url ?? '#projects'} target={item.url ? '_blank' : undefined} rel={item.url ? 'noopener noreferrer' : undefined}>{item.title}{item.url && <span aria-hidden="true"> ↗</span>}</a><span>{item.level}</span></li>)}</ul>}
                  </article>
                );
              })}
            </div>
          </section>

          <section className="hub-collections" aria-labelledby="hub-collections-title">
            <div className="hub-section-heading"><div><p className="eyebrow">Trusted starting points</p><h2 id="hub-collections-title">Featured collections</h2></div></div>
            <div className="hub-collection-list">{featuredCollections.map((collection) => <a className="hub-collection" key={collection.title} href={collection.url} target="_blank" rel="noopener noreferrer"><span>{collection.provider}</span><strong>{collection.title}</strong><small>{collection.description}</small><b aria-hidden="true">↗</b></a>)}</div>
          </section>

          <section id="projects" className="hub-projects" aria-labelledby="hub-projects-title">
            <div className="hub-section-heading"><div><p className="eyebrow">Build to learn</p><h2 id="hub-projects-title">Hands-on project ideas</h2><p>Start with a bounded problem; add security, evaluation and operations as you progress.</p></div></div>
            <div className="hub-project-levels">{resourceLevels.slice(0, 3).map((projectLevel) => {
              const ideas = resources.filter((item) => item.category === 'Project Ideas' && item.level === projectLevel);
              return <div className="hub-project-level" key={projectLevel}><h3><span className={`hub-level hub-level--${projectLevel.toLowerCase()}`}>{projectLevel}</span><span>{ideas.length} ideas</span></h3><ul>{ideas.map((idea) => <li key={idea.id}><a href={`#resource-${idea.id}`}>{idea.title}</a></li>)}</ul></div>;
            })}</div>
          </section>

          <section className="hub-challenge" aria-labelledby="hub-challenge-title">
            <div><p className="eyebrow">Small steps, steady practice</p><h2 id="hub-challenge-title">Weekly learning challenges</h2><p>Choose one challenge, capture evidence and reflect on what you would improve next.</p></div>
            <div className="hub-challenge__list">{weeklyChallenges.map((challenge, index) => <details key={challenge.id}><summary><span>Week {index + 1}</span><strong>{challenge.title}</strong></summary><p>{challenge.brief}</p></details>)}</div>
          </section>

          <section className="hub-catalogue" aria-labelledby="hub-catalogue-title">
            <div className="hub-section-heading hub-section-heading--catalogue"><div><p className="eyebrow">Search and consolidate</p><h2 id="hub-catalogue-title">Resource library</h2><p>Filter across courses, repositories, tools and project guides.</p></div><p className="hub-result-count" role="status">{filteredResources.length} of {resources.length} resources</p></div>
            <div className="hub-filters">
              <label className="hub-search"><span aria-hidden="true">⌕</span><span className="visually-hidden">Search all AI resources</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search topics, tools, providers…" /></label>
              <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}><option value="">All categories</option>{resourceCategories.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label>Level<select value={level} onChange={(event) => setLevel(event.target.value)}><option value="">All levels</option>{resourceLevels.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label>Technology<select value={technology} onChange={(event) => setTechnology(event.target.value)}><option value="">All technologies</option>{resourceTechnologies.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label>Resource type<select value={type} onChange={(event) => setType(event.target.value)}><option value="">All types</option>{resourceTypes.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label>Tag<select value={tag} onChange={(event) => setTag(event.target.value)}><option value="">All tags</option>{allTags.map((item) => <option key={item}>{item}</option>)}</select></label>
              {filtersActive && <button className="hub-clear" type="button" onClick={clearFilters}>Clear filters</button>}
            </div>
            {favouritesOnly && progress.favourites.length === 0 && <p className="hub-empty">No saved resources yet. Use the Save control on a resource card to add a favourite.</p>}
            {filteredResources.length ? <div className="hub-resource-grid">{filteredResources.map((item) => {
              const relatedResources = resources.filter((candidate) => candidate.id !== item.id && (candidate.learningPath === item.learningPath || candidate.category === item.category)).slice(0, 3);
              return <div id={`resource-${item.id}`} key={item.id}><ResourceCard item={item} favourite={progress.favourites.includes(item.id)} completed={progress.completed.includes(item.id)} note={progress.notes[item.id] ?? ''} relatedResources={relatedResources} onFavourite={() => toggleProgress('favourites', item.id)} onCompleted={() => toggleProgress('completed', item.id)} onNote={(value) => setProgress((current) => ({ ...current, notes: { ...current.notes, [item.id]: value } }))} /></div>;
            })}</div> : <div className="hub-empty"><h3>No resources match these filters</h3><p>Try a broader search or clear one or more filters.</p><button className="button" type="button" onClick={clearFilters}>Clear filters</button></div>}
          </section>

          <section className="hub-recent" aria-labelledby="hub-recent-title"><div className="hub-section-heading"><div><p className="eyebrow">Fresh in the hub</p><h2 id="hub-recent-title">Recently added</h2></div></div><ul>{recentlyAdded.map((item) => <li key={item.id}><span>{item.lastUpdated}</span><a href={item.url ?? `#resource-${item.id}`}>{item.title}</a><span>{item.resourceType}</span></li>)}</ul></section>
          <p className="hub-local-note">Favourites, completion and notes are stored in this browser on this device. They are not synced across devices.</p>
        </div>
      </main>
    </>
  );
}
