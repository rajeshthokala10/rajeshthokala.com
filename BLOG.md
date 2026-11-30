# Writing a blog post

The blog at https://rajeshthokala.com/blog/ is built by GitHub Pages (Jekyll) on every push to `main`.

1. Copy `_drafts/post-template.md` to `_posts/YYYY-MM-DD-short-title.md`
   (for example `_posts/2026-12-05-fine-tuning-a-telugu-slm.md`). The date and the file name make the URL:
   `/blog/2026/12/fine-tuning-a-telugu-slm/`.
2. Edit the front matter (`title`, `description`, `tags`) and write the post in Markdown.
3. Pictures: put them in `assets/blog/` and use `![What the picture shows](/assets/blog/name.png)`.
4. Commit and push to `main`. The post is live in about a minute, on the blog page, in the RSS feed
   (`/blog/feed.xml`) and in the sitemap.

Drafts: files in `_drafts/` are never published. A post with a future date is not published until that date
when the site is next built.
