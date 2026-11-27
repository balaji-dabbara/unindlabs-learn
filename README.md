# UNIND LMS Foundation (Phase 1)

This repository contains a separate LMS foundation built with DocFX and MDX-ready extensions.

## Purpose

- Keep LMS delivery separate from the marketing website.
- Publish structured, searchable, mobile-friendly learning content.
- Align curriculum to four academy paths:
  1. Foundations of Software Engineering
  2. Practical Software Engineering & AI
  3. Production Engineering, System Design & Agentic AI
  4. Internship

## Quick start

Prerequisites:

- .NET SDK 8+
- DocFX (`dotnet tool install -g docfx`)
- Node.js 20+

Run locally:

```bash
dotnet tool restore
docfx docfx.json --serve
```

Build site:

```bash
docfx docfx.json
```

Output will be generated in `_site/`.
