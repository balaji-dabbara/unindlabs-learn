import syllabus from './syllabus.json';
import foundationsLessons from './lessons/foundations.json';
import internshipLessons from './lessons/internship.json';
import practicalAiLessons from './lessons/practical-ai.json';
import productionAgenticLessons from './lessons/production-agentic.json';
import diagramClasses from './diagrams/_classes.mmd?raw';

/**
 * Diagrams, one file per lesson: `diagrams/<path id>/<lesson id>.mmd` (Mermaid) or `.svg` (for
 * example an Excalidraw export, with an optional `<lesson id>.caption.txt`: first line title, the
 * rest caption). Mermaid files take their title from front matter and their caption from a
 * `%% caption:` comment.
 */
const mermaidFiles = import.meta.glob('./diagrams/*/*.mmd', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const svgFiles = import.meta.glob('./diagrams/*/*.svg', { query: '?url', import: 'default', eager: true }) as Record<string, string>;
const captionFiles = import.meta.glob('./diagrams/*/*.caption.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

/**
 * The canonical, detailed UNIND syllabus. `syllabus.json` is the single source: the LMS renders
 * from it and `npm run generate:syllabus` writes each path's `docs/paths/<path>/syllabus.md` from it.
 * The Launchpad marketing site keeps only a high-level summary of each path.
 *
 * Structure: path → milestones → modules → lessons (one per syllabus topic) → a hands-on module
 * lab, with milestone project briefs and exactly one final capstone milestone. Lesson content lives
 * in `lessons/<path id>.json`, keyed by lesson id. No durations, fees or prices.
 */

export type SkillStage = 'Introduced' | 'Practised' | 'Production-ready' | '—';

type RawModule = { title: string; intro?: string; topics: string[]; lab: Omit<Lab, 'id'> };
type RawMilestone = {
  id: string;
  title: string;
  goal: string;
  modules: RawModule[];
  projects: ProjectBrief[];
  capstone?: boolean;
};
type RawPath = Omit<Path, 'milestones'> & { milestones: RawMilestone[] };

export type CodeLanguage = 'csharp' | 'java' | 'python' | 'sql' | 'html' | 'css' | 'javascript' | 'json' | 'http' | 'bash' | 'yaml' | 'markdown' | 'text';

/** "Explore further": search terms, an optional comparison table and extra reading for one lesson. */
export type LessonExplore = {
  /** Related words and ideas learners can search for on their own. */
  terms: string[];
  /** A short table comparing options (for example tech stacks), shown when it helps. */
  table?: { caption: string; columns: string[]; rows: string[][] };
  /** Further reading, as [title, url]. */
  links: [string, string][];
};

/** The languages a concept is compared in, in display order. */
export const comparisonLanguages = ['csharp', 'java', 'python', 'javascript'] as const;
export type ComparisonLanguage = (typeof comparisonLanguages)[number];

/** One concept written in several languages. Every snippet prints the same output. */
export type LanguageComparison = {
  intro: string;
  snippets: { language: ComparisonLanguage; source: string }[];
  /** What every snippet prints. */
  output: string;
  /** How the languages differ for this concept. */
  differences: string[];
};

/** One tool to install before the path starts. */
export type SetupItem = {
  id: string;
  title: string;
  why: string;
  required: boolean;
  /** Official download and setup pages, as [title, url]. */
  links: [string, string][];
  steps: string[];
  /** A command (or check) that proves the tool works. */
  verify: string;
};

export type PathSetup = { intro: string; items: SetupItem[] };

/** A real-world example: a product or platform people know, and an optional code snippet. */
export type LessonExample = {
  title: string;
  text: string;
  /** Minimal steps to try the code yourself. */
  code?: { language: CodeLanguage; source: string; run?: string[] };
};

/** The teaching content of one lesson. */
export type LessonContent = {
  overview: string;
  concepts: string[];
  practice: string;
  pitfalls: string[];
  check: string[];
  /** Official sources, as [title, url]. Summarise and link; never copy. */
  references: [string, string][];
  /** Estimated focused effort, in minutes. An estimate of working time, not a calendar promise. */
  minutes: number;
  /** Real-world examples relating the concept to products and platforms, with code where it helps. */
  examples?: LessonExample[];
  /** One or two sentences connecting this lesson to the one before it. */
  leadIn?: string;
  /** Search terms, a comparison table and further reading for learners who want to go deeper. */
  explore?: LessonExplore;
  /** The same concept in C#, Java, Python and JavaScript. */
  compare?: LanguageComparison;
};

export type LessonDiagram =
  | { kind: 'mermaid'; title: string; caption: string; source: string }
  | { kind: 'image'; title: string; caption: string; url: string };

export type Lesson = {
  id: string;
  title: string;
  content: LessonContent;
  diagram?: LessonDiagram;
};

/** Splits a Mermaid file into its title, caption and the diagram body (with shared styles). */
export function parseMermaid(text: string, fallbackTitle: string) {
  const normalised = text.replace(/\r\n/g, '\n');
  const front = normalised.match(/^---\n([\s\S]*?)\n---\n/);
  const title = front?.[1].match(/^title:\s*(.+)$/m)?.[1].trim() ?? fallbackTitle;
  const body = front ? normalised.slice(front[0].length) : normalised;
  const caption = body.match(/^%%\s*caption:\s*(.+)$/m)?.[1].trim() ?? '';
  const diagram = body.replace(/^%%\s*caption:.*$/m, '').trim();
  // Shared styles (classDef) only apply to flowcharts; other diagram types would not parse with them.
  const source = /^(flowchart|graph)\b/.test(diagram) ? `${diagram}\n${diagramClasses}` : diagram;
  return { title, caption, source };
}

function diagramFor(pathId: string, lessonId: string, lessonTitle: string): LessonDiagram | undefined {
  const base = `./diagrams/${pathId}/${lessonId}`;
  const mermaid = mermaidFiles[`${base}.mmd`];
  if (mermaid) return { kind: 'mermaid', ...parseMermaid(mermaid, lessonTitle) };
  const url = svgFiles[`${base}.svg`];
  if (url) {
    const [title, ...rest] = (captionFiles[`${base}.caption.txt`] ?? lessonTitle).trim().split('\n');
    return { kind: 'image', url, title: title.trim(), caption: rest.join(' ').trim() };
  }
  return undefined;
}

/** A milestone project, reviewed by a mentor before the learner moves on. */
export type ProjectBrief = {
  /** One-line summary shown in lists. */
  summary: string;
  title: string;
  problem: string;
  deliverables: string[];
  evaluation: string[];
};

export type CapstoneBrief = {
  title: string;
  scenario: string;
  phases: string[];
  rubric: string[];
};

export type SubmissionType = 'code' | 'notes' | 'report' | 'demo' | 'presentation';

/** The practical exercise that ends every module. Learners must meet every criterion to finish it. */
export type Lab = {
  /** Progress id, `lab-<module id>`. */
  id: string;
  title: string;
  brief: string;
  tasks: string[];
  acceptance: string[];
  submission: SubmissionType;
  stretch: string;
  /** Estimated focused effort, in minutes (excluding the optional stretch goal). */
  minutes: number;
};

export type Module = {
  id: string;
  title: string;
  /** What the module covers, why it matters and what you will do. Shown before its lessons. */
  intro?: string;
  lessons: Lesson[];
  lab: Lab;
};

export type Milestone = {
  id: string;
  title: string;
  /** What the learner can do when the milestone is complete. */
  goal: string;
  modules: Module[];
  /** Milestone projects reviewed by a mentor before the learner moves on. */
  projects: ProjectBrief[];
  capstone?: boolean;
};

export type Path = {
  /** LMS route id: `/paths/<id>`. */
  id: string;
  /** The matching path id on the Launchpad site: `/academy/<launchpadId>`. */
  launchpadId: string;
  number: number;
  title: string;
  shortTitle: string;
  tagline: string;
  audience: string;
  summary: string;
  level: string;
  pace: string;
  format: string;
  entry: string;
  prerequisites: string[];
  accent: string;
  highlights: string[];
  aiHighlights: string[];
  milestones: Milestone[];
  capstone: string;
  capstoneBrief: CapstoneBrief;
  outcomes: string[];
  /** When true, the validator requires a diagram for every lesson in the path. */
  diagramsRequired?: boolean;
  /** When true, the validator requires real-world examples for every lesson in the path. */
  examplesRequired?: boolean;
  /** When true, the validator requires an introduction for every module in the path. */
  moduleIntrosRequired?: boolean;
  /** When true, the validator requires a lead-in for every lesson in the path. */
  leadInsRequired?: boolean;
  /** When true, the validator requires an "Explore further" section for every lesson in the path. */
  exploreRequired?: boolean;
  /** "Before you start" setup guide: the minimum tools to install before the first milestone. */
  setup?: PathSetup;
};

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/c#/gi, 'csharp')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const lessonContent: Record<string, Record<string, LessonContent>> = {
  foundations: foundationsLessons as unknown as Record<string, LessonContent>,
  'practical-ai': practicalAiLessons as unknown as Record<string, LessonContent>,
  'production-agentic': productionAgenticLessons as unknown as Record<string, LessonContent>,
  internship: internshipLessons as unknown as Record<string, LessonContent>,
};

const contentFor = (pathId: string, lessonId: string) => {
  const content = lessonContent[pathId]?.[lessonId];
  if (!content) throw new Error(`No lesson content for ${pathId}/${lessonId}`);
  return content;
};

const buildPath = (raw: RawPath): Path => ({
  ...raw,
  milestones: raw.milestones.map((milestone) => ({
    ...milestone,
    modules: milestone.modules.map((module) => ({
      id: slugify(module.title),
      title: module.title,
      intro: module.intro,
      lessons: module.topics.map((topic) => ({
        id: slugify(topic),
        title: topic,
        content: contentFor(raw.id, slugify(topic)),
        diagram: diagramFor(raw.id, slugify(topic), topic),
      })),
      lab: { id: `lab-${slugify(module.title)}`, ...module.lab },
    })),
  })),
});

export const paths: Path[] = (syllabus.paths as RawPath[]).map(buildPath);

export const skillsMatrix = syllabus.skillsMatrix as {
  skill: string;
  stages: Record<string, SkillStage>;
}[];

export const modulesOf = (path: Path) => path.milestones.flatMap((milestone) => milestone.modules);

export const lessonsOf = (path: Path) =>
  path.milestones.flatMap((milestone) =>
    milestone.modules.flatMap((module) =>
      module.lessons.map((lesson) => ({ lesson, module, milestone })),
    ),
  );

export const labsOf = (path: Path) =>
  path.milestones.flatMap((milestone) =>
    milestone.modules.map((module) => ({ lab: module.lab, module, milestone })),
  );

/** Estimated effort for a module: its lessons plus its lab. */
export const moduleMinutes = (module: Module) =>
  module.lessons.reduce((total, lesson) => total + lesson.content.minutes, 0) + module.lab.minutes;

/** Estimated effort for a milestone's lessons and labs (milestone projects are not included). */
export const milestoneMinutes = (milestone: Milestone) =>
  milestone.modules.reduce((total, module) => total + moduleMinutes(module), 0);

export const pathMinutes = (path: Path) =>
  path.milestones.reduce((total, milestone) => total + milestoneMinutes(milestone), 0);

/** Everything a learner completes in a path: every lesson and every module lab. */
export const progressIdsOf = (path: Path) => [
  ...lessonsOf(path).map((item) => item.lesson.id),
  ...labsOf(path).map((item) => item.lab.id),
];

export const submissionLabels: Record<SubmissionType, string> = {
  code: 'Code in your repository',
  notes: 'Written notes',
  report: 'Written report',
  demo: 'Live demo',
  presentation: 'Presentation',
};
