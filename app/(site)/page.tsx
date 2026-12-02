import { Awards } from "@/components/home/awards";
import { Blog } from "@/components/home/blog";
import { Clients } from "@/components/home/clients";
import { ContactBand } from "@/components/home/contact-band";
import { DemolitionTypes } from "@/components/home/demolition-types";
import { Guarantee } from "@/components/home/guarantee";
import { HeroBanner } from "@/components/home/hero-banner";
import { Hotline } from "@/components/home/hotline";
import { Intro } from "@/components/home/intro";
import { Packages } from "@/components/home/packages";
import { Promos } from "@/components/home/promos";
import { SeoText } from "@/components/home/seo-text";
import { Services } from "@/components/home/services";
import { TeamSlider } from "@/components/home/team-slider";
import { TrustVideos } from "@/components/home/trust-videos";
import { VideoGroups } from "@/components/home/video-groups";
import { WhyUs } from "@/components/home/why-us";
import { absolute, jsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

// The home page leads with the services people search for; the company name is already in every result.
export const metadata = pageMetadata({
  title: "รับเหมาก่อสร้าง รื้อถอนทุบตึก รีโนเวท ต่อเติม บิ้วอิน | นวิญญา 1979",
  description: site.description,
  path: "/",
});

// Tells Google which name to show for the site in results ("site name"), instead of the domain.
const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": absolute("/#website"),
  name: "นวิญญา 1979",
  alternateName: [site.company, site.companyEn, "navinya1979.com"],
  url: site.url,
  inLanguage: "th-TH",
  publisher: { "@id": absolute("/#business") },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(website) }} />
      <HeroBanner />
      <Intro />
      <Services />
      <Promos />
      <TrustVideos />
      <Awards />
      <Clients />
      <Packages />
      <VideoGroups />
      <DemolitionTypes />
      <ContactBand />
      <WhyUs />
      <TeamSlider />
      <Guarantee />
      <Hotline />
      <Blog />
      <SeoText />
    </>
  );
}
