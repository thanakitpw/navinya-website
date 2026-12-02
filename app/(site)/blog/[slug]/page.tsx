import { CmsImage } from "@/components/cms-image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/page-head";
import { formatDate, getPost, getPosts } from "@/lib/blog";
import { getCopy } from "@/lib/cms/read";
import { absolute, jsonLd, pageMetadata } from "@/lib/seo";
import { site as defaults } from "@/lib/site";
import { getSiteData } from "@/lib/site-data";

type Props = { params: Promise<{ slug: string }> };

// Posts published after the build render on first request.
export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await getPost((await params).slug);
  if (!found) return {};
  const { post } = found;
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.cover,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const found = await getPost((await params).slug);
  if (!found) notFound();
  const { post, html } = found;
  const [c, site] = await Promise.all([getCopy("blog"), getSiteData()]);
  const related = (await getPosts()).filter((p) => p.slug !== post.slug).slice(0, 3);

  // The breadcrumb comes from PageHead, like every other page.
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: absolute(post.cover),
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: absolute(`/blog/${post.slug}`),
    author: { "@type": "Organization", name: defaults.company, url: defaults.url },
    publisher: { "@type": "Organization", name: defaults.company, logo: absolute("/logo.webp") },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(article) }} />
      <PageHead
        title={post.title}
        lead={`${post.category} · ${formatDate(post.date)} · อ่าน ${post.readTime}`}
        crumbs={[{ label: c.head.title, href: "/blog" }, { label: post.title }]}
      />
      <section className="works">
        <div className="container bl-layout">
          <article className="ct-card bl-article">
            <CmsImage src={post.cover} alt={post.coverAlt} width={1600} height={1000} sizes="(max-width: 900px) 100vw, 720px" preload />
            {/* Article HTML comes from Markdown in the posts table, which only staff can write. */}
            <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          </article>
          <aside className="bl-side">
            <div className="ct-card">
              <h2>{c.article.quoteTitle}</h2>
              <p>{c.article.quoteText}</p>
              <a href={site.lineHref} target="_blank" rel="noopener noreferrer" className="cbtn cb-line">
                <span className="lg">LINE</span>
                <div>
                  <b>{site.line}</b>
                </div>
              </a>
              <a href={site.phoneHref} className="cbtn cb-phone">
                <div>
                  {c.article.callPrefix}
                  <b>{site.phone}</b>
                </div>
              </a>
            </div>
            <div className="ct-card">
              <h2>{c.article.relatedTitle}</h2>
              <ul className="bl-related">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
