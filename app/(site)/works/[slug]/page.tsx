import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/page-head";
import { Gallery } from "@/components/works/gallery";
import { absolute, jsonLd, pageMetadata, workSeo } from "@/lib/seo";
import { getServiceContent } from "@/lib/service-content";
import { getSiteData } from "@/lib/site-data";
import { getCategory, getProjects, workCategories } from "@/lib/works";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return workCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).slug);
  if (!category) return {};
  const seo = workSeo[category.slug];
  return pageMetadata({
    title: seo?.title ?? `${category.heading} | บริษัท นวิญญา 1979 จำกัด`,
    description: seo?.description ?? category.intro,
    path: `/works/${category.slug}`,
    image: category.cover,
  });
}

export default async function WorkCategoryPage({ params }: Props) {
  const { slug } = await params;
  const site = await getSiteData();
  const category = site.works.find((c) => c.slug === slug);
  if (!category) notFound();
  const content = await getServiceContent(slug);

  // The service this page sells, tied to the business described site-wide, plus its FAQ.
  const service = content && {
    "@context": "https://schema.org",
    "@type": "Service",
    name: workSeo[slug]?.title.split(" | ")[0] ?? category.title,
    serviceType: category.title,
    description: workSeo[slug]?.description ?? category.intro,
    url: absolute(`/works/${slug}`),
    image: absolute(category.cover),
    provider: { "@id": absolute("/#business") },
    areaServed: { "@type": "Country", name: "ประเทศไทย" },
  };
  const faq = content?.faqs.length && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      {service && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(service) }} />}
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faq) }} />}
      <PageHead
        title={category.heading}
        lead={category.intro}
        crumbs={[{ label: site.nav.works, href: "/works" }, { label: category.title }]}
      />
      <section className="works">
        <div className="container">
          <div className="wk-tabs">
            {site.works.map((c) => (
              <Link href={`/works/${c.slug}`} key={c.slug} className={c.slug === slug ? "on" : undefined}>
                {c.title}
              </Link>
            ))}
          </div>
          {(await getProjects(slug)).map((p, i) => (
            <div className="proj" key={p.title} data-work-project={p.title}>
              <h2>
                {p.title}{" "}
                <small>
                  {p.photos.length} {site.workLabels.photoUnit}
                </small>
              </h2>
              <Gallery photos={p.photos} title={p.title} eager={i === 0 ? 4 : 0} />
            </div>
          ))}
          {content && (
            // Service text comes from Markdown files in the repo, which only the developers edit.
            <article className="ct-card svc-detail">
              <div className="prose" dangerouslySetInnerHTML={{ __html: content.html }} />
            </article>
          )}
        </div>
      </section>
    </>
  );
}
