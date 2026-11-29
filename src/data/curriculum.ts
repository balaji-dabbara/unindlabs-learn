import syllabus from './syllabus.json';

/**
 * The canonical, detailed UNIND syllabus. `syllabus.json` is the single source: the LMS renders
 * from it and `npm run generate:syllabus` writes each path's `docs/paths/<path>/syllabus.md` from it.
 * The Launchpad marketing site keeps only a high-level summary of each path.
 *
 * Structure: path → milestones → modules → lessons (one per syllabus topic) → a hands-on module
 * lab, with milestone projects and exactly one final capstone milestone. No durations, fees or prices.
 */

export type SkillStage = 'Introduced' | 'Practised' | 'Production-ready' | '—';

type RawModule = { title: string; topics: string[]; lab: Omit<Lab, 'id'> };
type RawMilestone = {
  id: string;
  title: string;
  goal: string;
  modules: RawModule[];
  projects: string[];
  capstone?: boolean;
};
type RawPath = Omit<Path, 'milestones'> & { milestones: RawMilestone[] };

export type Lesson = {
  id: string;
  title: string;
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
};

export type Module = {
  id: string;
  title: string;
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
  projects: string[];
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
  outcomes: string[];
};

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/c#/gi, 'csharp')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const buildPath = (raw: RawPath): Path => ({
  ...raw,
  milestones: raw.milestones.map((milestone) => ({
    ...milestone,
    modules: milestone.modules.map((module) => ({
      id: slugify(module.title),
      title: module.title,
      lessons: module.topics.map((topic) => ({ id: slugify(topic), title: topic })),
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
