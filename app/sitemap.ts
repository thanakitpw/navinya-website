import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { absolute } from "@/lib/seo";
import { workCategories } from "@/lib/works";

// Every public page. Work pages and articles come from the same lists their routes are built from,
// so a new category or published article shows up here on the next build or revalidation.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    { url: absolute("/"), changeFrequency: "weekly", priority: 1 },
    ...workCategories.map((c) => ({
      url: absolute(`/works/${c.slug}`),
      changeFrequency: "monthly" as const,
      priority: c.slug === "volunteer" ? 0.4 : 0.9,
    })),
    { url: absolute("/works"), changeFrequency: "monthly", priority: 0.8 },
    { url: absolute("/contact"), changeFrequency: "yearly", priority: 0.8 },
    { url: absolute("/about"), changeFrequency: "yearly", priority: 0.6 },
    { url: absolute("/about/team"), changeFrequency: "yearly", priority: 0.5 },
    { url: absolute("/about/certificates"), changeFrequency: "yearly", priority: 0.4 },
    { url: absolute("/blog"), changeFrequency: "weekly", priority: 0.6 },
  ];

  const posts = (await getPosts()).map((p) => ({
    url: absolute(`/blog/${p.slug}`),
    ...(p.date && { lastModified: new Date(p.date) }),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...pages, ...posts];
}
