# Field & Code · 田野与代码

## 写一篇文章

在 GitHub 的 content/post 目录选择 Add file → Create new file，文件名填 my-first-post.md（每篇换一个英文短名），粘贴下面的内容，修改标题、日期和正文，然后提交到 master。

```markdown
---
title: "一片叶子上的两只跳蛛"
date: 2026-12-31
---

正文从这里开始。

## 小标题

继续写。
```

GitHub Actions 会自动构建。文章地址为 /p/my-first-post/。日期晚于构建时间的文章要等到下一次符合日期的构建才会出现。草稿可加 draft: true，公开仓库中的草稿源码仍然可见。

带图文章可建 content/post/my-first-post/index.md，图片放同一目录，用 ![说明](photo.webp) 引用。旧文章的 slug 保持不变。

## 网站维护

- 首页介绍在 content/_index.md，版式和研究手记在 layouts/home.html，关于页在 content/about.md。
- 相册在 data/photos.yaml，图片在 static/field，上传前请移除定位信息。
- 样式在 static/field.css。模板使用 Hugo 原生语法，无需 npm。
- 本地预览用 hugo server -D，发布检查用 hugo --minify。
