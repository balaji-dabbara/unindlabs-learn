---
contentType: lesson
lessonId: lesson-github
pathId: path-1
moduleId: module-developer-setup
title: GitHub
objectives:
  - 'Remotes: connecting a local repository with `git remote add origin`'
  - Pushing and pulling with `git push` and `git pull`
  - A README that explains the project and how to run it
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: GitHub

Module: [Developer setup](../modules/module-developer-setup.md)

_Where this fits: Git keeps your history on your own machine. GitHub puts it online, so mentors and teammates can see and build on it._

GitHub hosts Git repositories online so mentors and teammates can see, review and build on your work. Pushing regularly also backs up your work.

## Key concepts

- Remotes: connecting a local repository with `git remote add origin`
- Pushing and pulling with `git push` and `git pull`
- A README that explains the project and how to run it

## Diagram

**Sharing work through GitHub.** git push sends your commits to GitHub, where others can see them, and git pull brings their changes to you.

```mermaid
flowchart LR
  you["Your laptop<br/>local repository"]
  gh[("GitHub<br/>remote repository")]
  mate["Teammate’s laptop"]
  you -->|"git push"| gh
  gh -->|"git pull"| mate
  mate -->|"git push"| gh
  gh -.->|"git pull"| you
  class you,mate client
  class gh data
%% Shared Unind styles, appended to every diagram. Use them with `class <node ids> <style>`.
  classDef user fill:#fff4ec,stroke:#f26a21,color:#7a3410
  classDef client fill:#eef2fa,stroke:#142b5c,color:#142b5c
  classDef service fill:#142b5c,stroke:#142b5c,color:#ffffff
  classDef data fill:#e8f5ee,stroke:#257f55,color:#174f35
  classDef queue fill:#f5f7fb,stroke:#68738b,color:#2b3550
  classDef agent fill:#fde7d9,stroke:#c2500f,color:#7a3410
  classDef external fill:#ffffff,stroke:#68738b,color:#2b3550,stroke-dasharray:6 4
```

## In the real world

_Real products are simplified here to show the idea._

### Push to GitHub

Connect your local repository to GitHub and share it.

```bash
git remote add origin https://github.com/your-name/hello-app.git
git branch -M main
git push -u origin main
```

**Try it yourself:**

1. Create an empty repository on GitHub first (no README), and replace `your-name/hello-app` with your own.
2. Run the commands from your project folder, which must already be a Git repository with at least one commit.
3. Refresh the repository page on GitHub to see your files.

### Your public portfolio

Recruiters often look at GitHub profiles. A clean repository with a clear README is evidence of real work that a certificate cannot show.

## Try it

Create a GitHub repository, push your project, add a README and clone it into a new folder to prove the README works.

## Common mistakes

- Pushing secrets such as passwords or keys
- A README that skips steps you did once and forgot

## Check your understanding

1. What is the difference between `git commit` and `git push`?
2. How can you check someone else could run your project?

## Learn more from official sources

- [Get started with GitHub (GitHub Docs)](https://docs.github.com/en/get-started)

## Explore further

**Places to host Git repositories**

| Service | Known for |
| --- | --- |
| GitHub | Open source, pull requests, Actions, Copilot |
| GitLab | Built-in CI/CD, self-hosting |
| Azure Repos | Part of Azure DevOps, common in enterprises |
| Bitbucket | Works closely with Jira |

**Words to search for:** remote, push and pull, clone, fork, GitHub Actions, GitHub Pages, Codespaces, GitHub Student Developer Pack.

**Further reading:**

- [Hello World (GitHub Docs quickstart)](https://docs.github.com/en/get-started/using-github/hello-world)
- [GitHub Skills: interactive courses](https://skills.github.com/)
- [GitHub Student Developer Pack](https://education.github.com/pack)

Next: the module lab, [Set up your workbench](../exercises/exercise-developer-setup.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/github>
