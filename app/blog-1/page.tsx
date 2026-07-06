import fs from "fs";
import path from "path";
import matter from "gray-matter";

import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";

import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";

// Type your frontmatter shape for safety
interface BlogFrontmatter {
  title: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  tags?: string[];
}

export default async function BlogOnePage() {
  // 1. Read the raw markdown file from disk
  const filePath = path.join(process.cwd(), "content", "deep-learning.md");
  const fileContents = fs.readFileSync(filePath, "utf8");

  // 2. gray-matter splits frontmatter (YAML between ---) from the markdown body
  const { data, content } = matter(fileContents);
  const frontmatter = data as BlogFrontmatter;

  // 3. Convert the markdown body -> HTML (frontmatter is NOT part of this, gray-matter already stripped it)
  const processedContent = await remark()
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(content);

  const contentHtml = processedContent.toString();

  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">
      <article className="prose prose-slate dark:prose-invert mx-auto max-w-4xl px-6 py-16">

        {/* Category */}
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
          {frontmatter.category}
        </span>

        {/* Title */}
        <h1 className="mt-4">{frontmatter.title}</h1>

        {/* Author / meta */}
        <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
          <span>✍️ {frontmatter.author}</span>
          <span>•</span>
          <span>{frontmatter.date}</span>
          <span>•</span>
          <span>{frontmatter.readTime}</span>
        </div>

        {/* Tags */}
        <div className="mb-8 flex flex-wrap gap-2">
          {frontmatter.tags?.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-200 px-3 py-1 text-sm dark:bg-slate-800"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Markdown-derived content (this is where your code blocks render) */}
        <div
  className="
    prose
    prose-lg
    dark:prose-invert
    max-w-none

    prose-headings:font-bold
    prose-headings:text-slate-900
    dark:prose-headings:text-white

    prose-p:text-slate-700
    dark:prose-p:text-slate-300
    prose-p:leading-8
    prose-p:text-justify

    prose-li:leading-8
    prose-li:marker:text-indigo-500

    prose-a:text-indigo-600
    hover:prose-a:text-indigo-500

    prose-strong:text-slate-900
    dark:prose-strong:text-white

    prose-code:text-pink-500
    prose-code:before:content-none
    prose-code:after:content-none

    prose-pre:bg-slate-900
    prose-pre:rounded-xl
    prose-pre:p-5
    prose-pre:overflow-x-auto

    prose-blockquote:border-l-4
    prose-blockquote:border-indigo-500
    prose-blockquote:italic
  "
  dangerouslySetInnerHTML={{ __html: contentHtml }}
/>
      </article>
    </main>
  );
}