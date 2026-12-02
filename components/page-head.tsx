import Link from "next/link";
import { Fragment } from "react";
import { stripMarks } from "@/lib/cms/copy";
import { absolute, jsonLd } from "@/lib/seo";
import { getSiteData } from "@/lib/site-data";

type Crumb = { label: string; href?: string };

export async function PageHead({ title, lead, crumbs = [] }: { title: string; lead?: string; crumbs?: Crumb[] }) {
  const site = await getSiteData();
  // The visible trail, repeated for search results; the last crumb is the page itself.
  const trail = [{ label: site.nav.home, href: "/" }, ...crumbs];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: stripMarks(c.label),
      ...(c.href && { item: absolute(c.href) }),
    })),
  };
  return (
    <section className="page-head">
      {crumbs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }} />}
      <div className="container">
        {crumbs.length > 0 && (
          <nav className="crumbs">
            <Link href="/">{site.nav.home}</Link>
            {crumbs.map((c) => (
              <Fragment key={c.href ?? c.label}>
                {" › "}
                {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
              </Fragment>
            ))}
          </nav>
        )}
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
      </div>
    </section>
  );
}
