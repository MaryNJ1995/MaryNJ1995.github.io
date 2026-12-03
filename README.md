# marynj1995.github.io

Personal academic website of **Maryam Najafi**: research, publications, experience, projects, teaching, CV, and the bilingual (Persian / English) series **From Research to Production · از ریسرچ تا پروداکشن**.

Live at **https://marynj1995.github.io**. Built with [Astro](https://astro.build). The source lives on `main`; the built site is published to the `gh-pages` branch, which GitHub Pages serves.

Design: editorial layout, Fraunces / Inter / JetBrains Mono / Vazirmatn, light and dark themes, with a palette built around PANTONE 14-4812 **Aqua Splash**, the Pantone Color of the Year 2027 (`#85CED1`). Aqua Splash is used for diagrams and highlights; the darker `#176B70` carries text-level links and buttons so contrast stays above WCAG AA.

## Edit content

Everything on the main pages comes from four data files:

| File | What it holds |
|---|---|
| `src/data/profile.ts` | name, links, tagline, intro, research themes, skills, languages, **email** (empty = hidden) |
| `src/data/publications.ts` | papers, links, BibTeX, under-review work |
| `src/data/career.ts` | experience, education, teaching, mentoring, awards, news |
| `src/data/projects.ts` | project cards |

## Add a post

Each part of the series has two files with the same slug:

```
src/content/posts/fa/part-13.md   ← Persian original
src/content/posts/en/part-13.md   ← English version
```

Frontmatter (same keys in both files):

```yaml
---
lang: "fa"            # or "en"
part: 13
slug: "part-13"
date: "2026-12-05"
series: "از ریسرچ تا پروداکشن"   # or "From Research to Production"
title: "…"
summary: "…"          # the hook line, shown on cards
tags: ["RAG", "LLM"]
---
```

Single line breaks are kept, so LinkedIn text can be pasted as is. Put the pinned-comment details under `## 💬 جزئیات و مثال‌ها` / `## 💬 Details and examples` and the sources under `## 📎 منابع` / `## 📎 Sources`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Publish

```bash
./deploy/publish.sh   # builds and force-pushes dist/ to the gh-pages branch
```

To publish automatically on every push instead, move `deploy/github-actions-workflow.yml` to `.github/workflows/deploy.yml` and set Pages to "GitHub Actions". Pushing a workflow file needs a token with the `workflow` scope (`gh auth refresh -s workflow`).
