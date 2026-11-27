# Academy Mapping

How the Launchpad marketing site (`D:/GitHub/launchpad`) and this LMS (`unindlabs-learn`) share the
academy syllabus.

## Ownership

| Content | Owner | Location |
|---|---|---|
| Detailed syllabus: milestones, modules, topics/lessons, milestone projects, capstone, outcomes, skills matrix | **This repository** (canonical) | `src/data/syllabus.json` |
| Human-readable syllabus pages | This repository (generated) | `docs/paths/<path>/syllabus.md` via `npm run generate:syllabus` |
| Lessons, exercises, project briefs, capstone blueprints, assessment | This repository | `docs/paths/<path>/` |
| Path names, taglines, audience, summaries, highlights, admissions, FAQs, enquiries | Launchpad | `src/content/academy.ts` |

Launchpad keeps only a high-level view of each path and links here for the full syllabus. Change
detailed syllabus content in `src/data/syllabus.json` first. If a path's name, tagline or
milestone titles change, update the high-level summary in Launchpad to match.

The detailed syllabus was migrated from Launchpad `src/content/academy.ts` at commit `5213a40`.

## Path identifiers

Launchpad's ids are historical: its `foundations` id is Path 2, not Path 1. The LMS uses
descriptive ids and keeps the Launchpad id on each path as `launchpadId`.

| # | Path | LMS route | Launchpad route | Docs folder |
|---|---|---|---|---|
| 1 | Foundations of Software Engineering | `/paths/foundations` | `/academy/basic` | `path-1-foundations` |
| 2 | Practical Software Engineering & AI | `/paths/practical-ai` | `/academy/foundations` | `path-2-practical-se-ai` |
| 3 | Production Engineering, System Design & Agentic AI | `/paths/production-agentic` | `/academy/production` | `path-3-production-sd-agentic` |
| 4 | Internship in Product Lab | `/paths/internship` | `/academy/internship` | `path-4-internship` |

## Redirects

The LMS accepts Launchpad-style links and redirects them in the app:

- `/academy` -> `/`
- `/academy/<launchpadId>` -> `/paths/<id>` (for example `/academy/basic` -> `/paths/foundations`)

Launchpad can therefore link "See the full syllabus" to
`https://learn.unindlabs.com/academy/<course.id>` without knowing LMS ids.

## Website to LMS mapping

| Launchpad concept | LMS destination |
|---|---|
| Academy landing | `/` and `docs/paths/index.md` |
| Path page `/academy/<id>` | `/paths/<id>` and `docs/paths/<path>/index.md` |
| Milestone plan (`MilestonePlan`) | Path page syllabus section and `docs/paths/<path>/syllabus.md` |
| Skills matrix | `skillsMatrix` in `src/data/syllabus.json` |
| Project briefs (`/projects`) | Not migrated yet; see `docs/roadmap/todo-extension-points.md` |
| Assessment rubric blocks | `docs/paths/assessment-framework.md` |
| Final deliverables summary | `docs/paths/deliverables-by-path.md` |
