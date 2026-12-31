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

## 计划与学术简历

- content/plan.md 维护计划清单。固定编号对应浏览器里的进度，请勿重复或随意修改。网站公开，勿在源码中记录私人复盘。下载 JSON 可换设备恢复，导出 Markdown 用于总结。
- content/cv.md 维护学术 CV。更新论文时按年份插入 Markdown 条目。打开 /cv/ 可以打印或另存 PDF。
