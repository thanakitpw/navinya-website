import type { Metadata } from "next";
import { site } from "@/lib/site";

const defaultImage = "/images/demolition/ploenchit-excavators.webp";

/**
 * Title, description, canonical URL and social preview for one page.
 * Pages pass their own path so each one points search engines at itself on www.navinya1979.com,
 * never at the vercel.app copy.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = defaultImage,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.company,
      locale: "th_TH",
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** JSON for a `<script type="application/ld+json">`, with `<` escaped so text can't close the tag. */
export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const absolute = (path: string) => new URL(path, site.url).href;

// Search titles for the work pages. They double as the service pages (the home page links each
// service here), so the title leads with what people search for rather than "ผลงาน…".
export const workSeo: Record<string, { title: string; description: string }> = {
  demolition: {
    title: "รับรื้อถอน ทุบตึก รื้อถอนอาคาร โรงงาน | นวิญญา 1979",
    description:
      "รับรื้อถอนทุบตึก บ้าน อาคาร ตึกแถว ห้างสรรพสินค้า โรงงาน และงานรื้อระบบภายใน ด้วยเครื่องจักรหนัก ขนย้ายเศษวัสดุ เคลียร์พื้นที่พร้อมก่อสร้างใหม่ ทั้งในกรุงเทพฯ และต่างจังหวัด",
  },
  construction: {
    title: "รับเหมาก่อสร้าง อาคาร โกดัง โรงงาน | นวิญญา 1979",
    description:
      "รับสร้างบ้าน อาคารพาณิชย์ โกดัง โรงงาน ลานจอดรถ และงานโครงสร้าง ตั้งแต่งานฐานรากจนส่งมอบ ควบคุมงานโดยวิศวกร ดูผลงานก่อสร้างจริงของบริษัท นวิญญา 1979",
  },
  renovate: {
    title: "รับรีโนเวท บ้าน คอนโด ออฟฟิศ ร้านค้า | นวิญญา 1979",
    description:
      "รับรีโนเวทบ้านเก่า คอนโด ร้านค้า ออฟฟิศ ทั้งงานโครงสร้าง งานระบบ และงานตกแต่ง งานฝ้า กระจก อะลูมิเนียม มุ้งลวด กระเบื้องยาง ดูผลงานรีโนเวทจริง",
  },
  extension: {
    title: "รับต่อเติมบ้าน ครัว โรงจอดรถ กันสาด | นวิญญา 1979",
    description:
      "รับต่อเติมครัว โรงจอดรถ ห้องนอน ชั้นลอย กันสาด หลังคาเมทัลชีท ออกแบบให้กลมกลืนกับบ้านเดิม ถูกหลักวิศวกรรม ดูผลงานต่อเติมจริง",
  },
  builtin: {
    title: "รับทำบิ้วอิน ชุดครัว ตู้เสื้อผ้า ตู้ทีวี | นวิญญา 1979",
    description:
      "รับทำเฟอร์นิเจอร์บิ้วอินตามขนาดพื้นที่จริง ชุดครัว ตู้เสื้อผ้า ตู้ทีวี ตู้โชว์ ผลิตและติดตั้งเอง เลือกวัสดุได้ตามงบประมาณ ดูผลงานบิ้วอินจริง",
  },
  curtain: {
    title: "ผ้าม่าน วอลเปเปอร์ มู่ลี่ ม่านม้วน พร้อมติดตั้ง | นวิญญา 1979",
    description:
      "ม่านจีบ ม่านลอน ม่านม้วน มู่ลี่ และวอลเปเปอร์หลากหลายลาย สำหรับบ้าน สำนักงาน ร้านค้า และโรงพยาบาล บริการวัดพื้นที่และติดตั้งถึงที่",
  },
  shutter: {
    title: "ประตูม้วน ประตูม้วนไฟฟ้า ติดตั้ง ซ่อม | นวิญญา 1979",
    description:
      "ประตูม้วนเหล็ก สแตนเลส และประตูม้วนไฟฟ้า สำหรับบ้าน ร้านค้า โกดัง อาคารพาณิชย์ ติดตั้งใหม่ ซ่อม และบำรุงรักษา ติดตั้งทั่วประเทศ",
  },
  landfill: {
    title: "รับถมดิน ปรับพื้นที่ เตรียมที่ดินก่อสร้าง | นวิญญา 1979",
    description:
      "รับถมดิน ปรับระดับพื้นที่ เตรียมที่ดินสำหรับหมู่บ้านจัดสรรและโครงการก่อสร้าง ดูผลงานถมดินจริงของบริษัท นวิญญา 1979",
  },
};

// Structured parts of the company address, for search engines. Keep in step with the address in /admin.
const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: "151 หมู่ที่ 12 ซอยสุกไสว 2 ตำบลบางพลีใหญ่",
  addressLocality: "อำเภอบางพลี",
  addressRegion: "สมุทรปราการ",
  postalCode: "10540",
  addressCountry: "TH",
};

/** The company as a local contractor, so Google can tie the site to its name, phone, address and services. */
export function businessJsonLd(data: {
  company: string;
  companyEn: string;
  phones: string[];
  email: string;
  lineHref: string;
  services: { name: string; href: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": absolute("/#business"),
    name: data.company,
    alternateName: data.companyEn,
    url: site.url,
    logo: absolute("/logo.webp"),
    image: absolute(defaultImage),
    telephone: data.phones,
    email: data.email,
    address: postalAddress,
    hasMap: site.mapHref,
    // The areas the home page says the company covers.
    areaServed: ["กรุงเทพมหานคร", "นนทบุรี", "ปทุมธานี", "สมุทรปราการ"].map((name) => ({ "@type": "AdministrativeArea", name })),
    sameAs: [site.facebookHref, data.lineHref],
    makesOffer: data.services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, url: absolute(s.href) },
    })),
  };
}
