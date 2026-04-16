# MDX 发文说明

以后新增文章，直接在这个目录新建 `.mdx` 文件即可。

文章配图建议放在：`public/images/`

## 文件格式

```mdx
---
title: "文章标题"
description: "文章摘要"
date: "2026-04-16"
tag: "分类"
slug: "english-slug"
coverImage: "/images/example-cover.jpg"
---

这里写正文。
```

## 注意

- 文件名建议和 `slug` 保持一致，方便管理
- 发布后文章地址会是：`/posts/<slug>`
- 支持标准 Markdown 语法，也支持 MDX
- `coverImage` 可选，支持站内路径或完整图片 URL
- 以 `_` 开头的 MDX 文件会被视为模板或草稿，不会出现在正式文章列表里
