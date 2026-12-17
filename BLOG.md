# Writing on the blog

The blog at https://rajeshthokala.com/blog/ is built by GitHub Pages (Jekyll) on every push to `main`.
Posts are Markdown files in `_posts/`. Each post belongs to one **topic**, and each topic is a tab on the blog.

## Publish a post

1. Copy `_drafts/post-template.md` to `_posts/YYYY-MM-DD-short-title.md`
   (for example `_posts/2026-12-20-what-a-year-of-agents-taught-me.md`). The date and the file name make the URL:
   `/blog/2026/12/what-a-year-of-agents-taught-me/`.
2. Fill in the front matter at the top:
   - `title`: the headline.
   - `description`: one or two sentences, shown under the title, on the blog list and in link previews.
   - `topic`: the tab it goes under, by file name in `_topics/`: `ai-and-technology`, `leadership`, `career`, `life` or `thoughts`.
   - `tags`: optional, shown at the end of the post.
   - `cover`, `cover_alt`, `cover_caption`: optional picture at the top.
3. Write the post in Markdown below the front matter.
4. Pictures: put them in `assets/blog/` and use `![What the picture shows](/assets/blog/name.jpg)`.
5. Commit and push to `main`. The post is live in about a minute: on the blog's home page, under its topic tab,
   in the RSS feed (`/blog/feed.xml`) and in the sitemap.

From a phone or browser, with no tools installed: open the repository on github.com, go to `_posts`,
choose **Add file → Create new file**, name it `YYYY-MM-DD-short-title.md`, paste the template, write, and commit.

Drafts: files in `_drafts/` are never published. A post with a future date is published at the first build on or
after that date.

## Add or change a topic tab

Each file in `_topics/` is one tab and gets its own page at `/blog/topic/<file-name>/`.
To add one, create `_topics/books.md` (for example) with:

```yaml
---
title: Books
order: 6
description: What I'm reading and what stayed with me.
---
```

`order` sets its place in the row of tabs. Then use `topic: books` in a post. To rename a tab, change its `title`;
the file name stays the address, so old links keep working.

## How it is built

- `blog/index.html`: the blog's home page (lead story, latest writing, topic tabs).
- `_layouts/topic.html`: each topic's page. `_layouts/post.html`: a single post.
- `_includes/`: the tabs, a post in a list, the sidebar and the reading time.
- `assets/blog.css` and `assets/blog.js`: the blog's look, the reading progress bar and the Copy link button.
