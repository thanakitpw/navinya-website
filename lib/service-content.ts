import fs from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";

// Long-form text for each service page lives in content/services/<slug>.md, written to the voice guide in
// content/articles. The "## คำถามที่พบบ่อย" section uses "### question" headings so it can also be sent to
// search engines as FAQ data. next.config.ts bundles the folder with the /works/[slug] route.
const dir = path.join(process.cwd(), "content/services");
const faqHeading = "## คำถามที่พบบ่อย";

export type Faq = { question: string; answer: string };

function parseFaqs(md: string): Faq[] {
  const start = md.indexOf(faqHeading);
  if (start < 0) return [];
  const section = md.slice(start + faqHeading.length).split(/\n## /)[0];
  return section
    .split(/\n### /)
    .slice(1)
    .map((block) => {
      const [question, ...rest] = block.trim().split("\n");
      // Plain text for the structured data: drop Markdown links but keep their words.
      const answer = rest.join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
      return { question: question.trim(), answer };
    })
    .filter((f) => f.question && f.answer);
}

export async function getServiceContent(slug: string) {
  let md: string;
  try {
    md = await fs.readFile(path.join(dir, `${slug}.md`), "utf8");
  } catch {
    return null;
  }
  return { html: marked.parse(md, { async: false }), faqs: parseFaqs(md) };
}
