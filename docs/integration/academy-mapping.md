# Academy Mapping

This document maps current website academy content to LMS structure.

## Redirect and subsidiary setup

- Parent web app repository: `D:/GitHub/launchpad`
- LMS docs app repository: this repository (`unindlabs-learn`)
- Integration model: parent app routes academy traffic to LMS sub-path or LMS host.

Example redirect strategy (parent app):

- `/academy` -> LMS landing page
- `/academy/path-1` -> Path 1 index page
- `/academy/path-2` -> Path 2 index page
- `/academy/path-3` -> Path 3 index page
- `/academy/path-4` -> Path 4 index page

## Path alignment

The LMS preserves path naming and sequence:

1. Foundations of Software Engineering
2. Practical Software Engineering & AI
3. Production Engineering, System Design & Agentic AI
4. Internship

## Mapping approach

- Existing academy landing sections map to `docs/paths/index.md`.
- Existing path cards map to each path `index.md` page.
- Existing syllabus sections map to per-path `syllabus.md` pages.
- Existing exercise/project references map to path-level `exercises/`, `projects/`, and `capstone/` pages.

## Website to LMS mapping matrix

| Current academy concept (website) | LMS destination | Notes |
|---|---|---|
| Academy landing | `docs/paths/index.md` | Preserves path cards and sequence. |
| Path 1 overview | `docs/paths/path-1-foundations/index.md` | Same name and ordering retained. |
| Path 1 weekly syllabus | `docs/paths/path-1-foundations/syllabus.md` | Target schedule with flexible pacing note. |
| Path 2 overview | `docs/paths/path-2-practical-se-ai/index.md` | Includes .NET, Python, and AI focus. |
| Path 2 weekly syllabus | `docs/paths/path-2-practical-se-ai/syllabus.md` | Mirrors project sprint progression. |
| Path 3 overview | `docs/paths/path-3-production-sd-agentic/index.md` | Preserves production and agentic emphasis. |
| Path 3 weekly syllabus | `docs/paths/path-3-production-sd-agentic/syllabus.md` | Captures 12-week target cadence. |
| Internship track | `docs/paths/path-4-internship/index.md` | Kept for academy alignment continuity. |
| Assessment rubric blocks | `docs/paths/assessment-framework.md` | Shared evaluation model across paths. |
| Final deliverables summary | `docs/paths/deliverables-by-path.md` | Single source for path outputs. |
