# Dario-style Astro Blog Template

A minimal personal blog template using Astro, Markdown, and GitHub Pages.

The design is intentionally plain: a small header, a short bio, grouped writing sections, an archive page, and clean long-form article pages.

## 1. Install

```bash
npm install
```

## 2. Run locally

```bash
npm run dev
```

Open the local URL shown in your terminal.

## 3. Personalize

Edit these files first:

```text
src/lib/site.ts
src/content/posts/*.md
public/favicon.svg
```

Replace `Your Name`, email, GitHub, LinkedIn, and the example posts.

## 4. Add a new post

Create a new Markdown file inside:

```text
src/content/posts/
```

Example:

```md
---
title: "My New Essay"
description: "One-sentence summary."
date: 2026-05-08
section: "Essays"
type: "essay"
draft: false
---

Write your essay here.
```

Supported sections:

```text
Essays
Short posts
Projects
Research notes
Op-eds
Interviews
```

Supported URL types:

```text
essay
post
project
note
op-ed
interview
```

A post with `section: "Essays"` and `type: "essay"` will appear at:

```text
/essay/file-name/
```

## 5. Build

```bash
npm run build
```

## 6. Deploy to GitHub Pages

1. Push this project to GitHub.
2. Go to your repository settings.
3. Open **Pages**.
4. Set **Source** to **GitHub Actions**.
5. Push to the `main` branch.

The included workflow will build and deploy the site.

## 7. Repository name notes

The Astro config auto-detects GitHub Pages paths during GitHub Actions builds.

If the repository is named:

```text
yourusername.github.io
```

Your site will publish at:

```text
https://yourusername.github.io
```

If the repository is named:

```text
personal-blog
```

Your site will publish at:

```text
https://yourusername.github.io/personal-blog/
```

## 8. Custom domain later

You do not need a custom domain. If you buy one later, add a `public/CNAME` file and update the `site` value in `astro.config.mjs`.
