---
title: How to write notes
date: 1026-12-08
description: How notes work on this site.
indev: true
---

This is an example note. Notes are plain Markdown files in `src/content/notes/`; the file name becomes the URL, so this one lives at `/notes/000-tutorial`.

## Frontmatter

- `title` and `date` are required.
- `description` is optional; it's used in the list of notes and in link previews.
- `indev: true` keeps a note visible in `npm run dev`, but out of the built site. Remove it to publish.

Everything below the frontmatter is regular Markdown: **bold**, *italics*, [links](https://astro.build), lists, quotes and code.

> A quote looks like this.

```js
console.log('and code is highlighted');
```
