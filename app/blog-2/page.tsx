import fs from "fs";
import path from "path";
import matter from "gray-matter";

import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";

import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";

interface BlogFrontmatter {
  title: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  tags?: string[];
}

export default async function BlogTwoPage() {
  const filePath = path.join(
    process.cwd(),
    "content",
    "machine-learning.md"
  );

  const fileContents = fs.readFileSync(filePath, "utf8");

  const { data, content } = matter(fileContents);

  const frontmatter = data as BlogFrontmatter;

  const processedContent = await remark()
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(content);

  const contentHtml = processedContent.toString();

  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">
      <article className="mx-auto max-w-5xl px-8 py-16">

        <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
          {frontmatter.category}
        </span>

        <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {frontmatter.title}
        </h1>

        <div className="mt-5 mb-10 flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span>✍️ {frontmatter.author}</span>
          <span>•</span>
          <span>{frontmatter.date}</span>
          <span>•</span>
          <span>{frontmatter.readTime}</span>
        </div>

        <div className="mb-12 flex flex-wrap gap-3">
          {frontmatter.tags?.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-indigo-100 px-4 py-1 text-sm font-medium text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div
          className="
            prose
            prose-lg
            dark:prose-invert
            max-w-none
            prose-p:leading-8
            prose-p:text-justify
            prose-pre:rounded-xl
            prose-pre:overflow-x-auto
          "
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </article>
    </main>
  );
}