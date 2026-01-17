import rehypeKatex from 'rehype-katex';
import rehypeStringify from 'rehype-stringify';
import { remark } from 'remark';
import gfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';

export async function markdownToHtml(markdown: string) {
  const result = await remark()
    .use(gfm) // Support tables, autolink, etc.
    .use(remarkMath)
    .use(remarkRehype, { allowDangerousHtml: true }) // Convert to HTML AST, allowing raw HTML
    .use(rehypeKatex) // Math support
    .use(rehypeStringify, { allowDangerousHtml: true }) // Convert back to HTML string
    .process(markdown);
  return result.toString();
}
