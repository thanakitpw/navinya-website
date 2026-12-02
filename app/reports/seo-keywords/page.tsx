import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import s from "./report.module.css";

// A working document for the client and the web team, so keep it out of search results.
export const metadata: Metadata = {
  title: { absolute: "แผนคีย์เวิร์ด SEO | นวิญญา 1979" },
  robots: { index: false, follow: false },
};

type Kind = "ซื้อ" | "บริการ" | "ความรู้" | "กฎหมาย" | "แบรนด์";

// Competing sites are the organic results Google Thailand showed for the keyword on 2 Dec 2026.
const pages: { keywords: string; label: string; path: string; kind: Kind; rivals: string }[] = [
  { keywords: "นวิญญา 1979, บริษัท นวิญญา 1979 จำกัด, NAVINYA 1979", label: "หน้าแรก", path: "/", kind: "แบรนด์", rivals: "ชื่อเฉพาะของบริษัท" },
  { keywords: "รับเหมาก่อสร้าง สมุทรปราการ, บริษัทรับเหมาก่อสร้าง บางพลี", label: "หน้าแรก", path: "/", kind: "ซื้อ", rivals: "p-mec.co.th, saikou.construction, moneallcon.com, กลุ่มช่างใน Facebook" },
  { keywords: "รับรื้อถอนอาคาร, รับทุบตึก, รับรื้อถอนบ้าน", label: "งานรื้อถอนทุบตึก", path: "/works/demolition", kind: "ซื้อ", rivals: "ssp.co.th, ปิยะมิตร กรุ๊ป, sakchaidemolish.com, ณัฐชูรักษ์, top10bangkok.net" },
  { keywords: "รับสร้างโกดัง, รับเหมาก่อสร้างอาคาร โรงงาน", label: "งานก่อสร้าง", path: "/works/construction", kind: "ซื้อ", rivals: "p-mec.co.th, moneallcon.com, fastwork.co" },
  { keywords: "รับรีโนเวทบ้าน, รีโนเวทออฟฟิศ", label: "งานรีโนเวท", path: "/works/renovate", kind: "ซื้อ", rivals: "q-chang.com, completehome.co.th, smartfinn.co.th, fastwork.co" },
  { keywords: "รับต่อเติมบ้าน, ต่อเติมครัว, กันสาด", label: "งานต่อเติม", path: "/works/extension", kind: "ซื้อ", rivals: "scghome.com, completehome.co.th, ttmconstruction.com, fastwork.co" },
  { keywords: "รับทำบิ้วอิน, บิ้วอินครัว, ตู้เสื้อผ้าบิ้วอิน", label: "งานบิ้วอิน", path: "/works/builtin", kind: "ซื้อ", rivals: "pmkbuiltin.com, mocbuiltin.com, wuttiqdesign.com, mc-builtin.com" },
  { keywords: "ผ้าม่าน วอลเปเปอร์ พร้อมติดตั้ง", label: "ผ้าม่าน วอลเปเปอร์", path: "/works/curtain", kind: "ซื้อ", rivals: "up2curtain.com, homepro.co.th, vjcurtains.com" },
  { keywords: "ประตูม้วนไฟฟ้า, ประตูม้วนเหล็ก, ติดตั้งประตูม้วน", label: "ประตูม้วน", path: "/works/shutter", kind: "ซื้อ", rivals: "dusitshutter.com, 108auto.com, vksshutter.com" },
  { keywords: "รับถมดิน, ถมดินปรับพื้นที่", label: "งานถมดิน ปรับพื้นที่", path: "/works/landfill", kind: "ซื้อ", rivals: "ดูอิท เอ็นจิเนียร์, โชคอนันต์กรุ๊ป (Facebook), fastwork.co" },
  { keywords: "ผลงานรื้อถอน ก่อสร้าง รีโนเวท", label: "ผลงานของเรา", path: "/works", kind: "บริการ", rivals: "ยังไม่พบคู่แข่งที่ตรงคำนี้" },
  { keywords: "บริษัทรับเหมา จดทะเบียนถูกต้อง, ใบอนุญาตรื้อถอน", label: "ใบรับรอง / ใบอนุญาต", path: "/about/certificates", kind: "บริการ", rivals: "ยังไม่พบคู่แข่งที่ตรงคำนี้" },
  { keywords: "บทความรื้อถอน ก่อสร้าง ต่อเติม", label: "บทความ", path: "/blog", kind: "ความรู้", rivals: "baanlaesuan.com, home.co.th, scghome.com, ddproperty.com" },
  { keywords: "ติดต่อ นวิญญา 1979, ขอใบเสนอราคา รับเหมาก่อสร้าง", label: "ติดต่อเรา", path: "/contact", kind: "แบรนด์", rivals: "ชื่อเฉพาะของบริษัท" },
];

const published: { title: string; keyword: string; path: string }[] = [
  { title: "รื้อถอนอาคาร ขั้นตอนตั้งแต่สำรวจหน้างานจนเคลียร์พื้นที่", keyword: "รื้อถอนอาคาร", path: "/blog/building-demolition-process" },
  { title: "ขออนุญาตรื้อถอนอาคาร เอกสารที่ต้องเตรียมก่อนเริ่มงาน", keyword: "ขออนุญาตรื้อถอน", path: "/blog/demolition-permit" },
  { title: "รื้อถอนสำนักงานก่อนคืนพื้นที่เช่า ขอบเขตงานที่อาคารกำหนด", keyword: "รื้อถอนสำนักงาน", path: "/blog/office-strip-out" },
  { title: "ถมดินปรับพื้นที่หลังรื้อถอน เตรียมที่ดินให้พร้อมก่อสร้าง", keyword: "ถมดินปรับพื้นที่", path: "/blog/land-filling-after-demolition" },
  { title: "เปลี่ยนหน้าต่างอะลูมิเนียม รีโนเวทบานไม้เก่าพร้อมมุ้งลวด", keyword: "เปลี่ยนหน้าต่างอะลูมิเนียม", path: "/blog/aluminium-window-renovation" },
  { title: "ประตูม้วนร้านค้าและโกดัง เลือกแบบตามหน้ากว้างและการใช้งาน", keyword: "ประตูม้วน", path: "/blog/roller-shutter-guide" },
];

// Secondary keywords are what Google Thailand autocompletes for the primary keyword (2 Dec 2026).
const articles: { title: string; main: string; secondary: string[]; kind: Kind; to: string; proof: string }[] = [
  {
    title: "ราคารื้อถอนบ้านและอาคาร คิดจากอะไร อ่าน BOQ ก่อนเทียบใบเสนอราคา",
    main: "ราคารื้อถอน",
    secondary: ["ราคารื้อถอน ต่อตารางเมตร", "ค่ารื้อถอนบ้าน", "ราคารื้อถอนสิ่งปลูกสร้าง"],
    kind: "ซื้อ",
    to: "งานรื้อถอน",
    proof: "ต้องได้ช่วงราคาจริงจากลูกค้าก่อนเขียน",
  },
  {
    title: "ต่อเติมครัวหลังบ้านทาวน์โฮม แยกฐานรากอย่างไรไม่ให้ทรุด",
    main: "ต่อเติมครัวหลังบ้าน",
    secondary: ["ต่อเติมครัวหลังบ้าน ราคา", "ต่อเติมครัวหลังบ้าน ทาวน์โฮม", "ต่อเติมครัวหลังบ้านต้องขออนุญาตไหม"],
    kind: "ซื้อ",
    to: "งานต่อเติม",
    proof: "งานต่อเติมห้องและกันสาดในแกลเลอรี",
  },
  {
    title: "สร้างโกดังเก็บสินค้า งบประมาณขึ้นกับขนาด โครงสร้าง และพื้น",
    main: "สร้างโกดัง",
    secondary: ["รับสร้างโกดัง", "สร้างโกดังขนาดเล็ก", "สร้างโกดัง ราคา"],
    kind: "ซื้อ",
    to: "งานก่อสร้าง",
    proof: "งานก่อสร้างและประตูม้วนโกดัง จ.บึงกาฬ",
  },
  {
    title: "ต่อเติมบ้านต้องขออนุญาตไหม แยกตามงานที่จะทำ",
    main: "ต่อเติมบ้านต้องขออนุญาตไหม",
    secondary: ["ต่อเติมบ้านต้องแจ้งเทศบาลไหม", "ต่อเติมบ้าน ไม่ขออนุญาต", "ต่อเติมบ้าน ขออนุญาต อบต"],
    kind: "กฎหมาย",
    to: "งานต่อเติม",
    proof: "พ.ร.บ. ควบคุมอาคาร พ.ศ. 2522",
  },
  {
    title: "รีโนเวทบ้านเก่า 30 ปี ตรวจโครงสร้างและงานระบบก่อนตั้งงบ",
    main: "รีโนเวทบ้านเก่า",
    secondary: ["รีโนเวทบ้านเก่า 2 ชั้น", "รีโนเวทบ้านเก่าชั้นเดียว", "รีโนเวทบ้าน ราคา"],
    kind: "บริการ",
    to: "งานรีโนเวท",
    proof: "งานเปลี่ยนหน้าต่างไม้เก่า มุ้งลวด 70 ชุด",
  },
  {
    title: "ประตูม้วนไฟฟ้าเปิดไม่ได้ อาการเสียที่พบบ่อยและเมื่อไรควรเปลี่ยน",
    main: "ซ่อมประตูม้วน",
    secondary: ["ซ่อมประตูม้วนไฟฟ้า", "ประตูม้วนไฟฟ้า เปิดไม่ได้", "ซ่อมประตูม้วน ราคา"],
    kind: "บริการ",
    to: "ประตูม้วน",
    proof: "งานติดตั้งประตูม้วนกว่า 370 รูป",
  },
  {
    title: "บิ้วอินครัว เลือกวัสดุ HMR WPC หรืออะลูมิเนียมตามจุดที่โดนน้ำ",
    main: "บิ้วอินครัว",
    secondary: ["บิ้วอินครัว ราคา", "บิ้วอินครัว ใช้วัสดุอะไรดี", "บิ้วอินครัวปูน"],
    kind: "ความรู้",
    to: "งานบิ้วอิน",
    proof: "งานบิ้วอินกว่า 10 โครงการ",
  },
  {
    title: "ทำฝ้าเพดาน ฝ้ายิปซัม ฝ้า PVC และฝ้าอะลูมิเนียม ต่างกันตรงไหน",
    main: "ทำฝ้าเพดาน",
    secondary: ["ทำฝ้าเพดาน ราคา", "ฝ้าเพดาน มีกี่แบบ", "ฝ้าเพดาน pvc"],
    kind: "ความรู้",
    to: "งานรีโนเวท",
    proof: "งานฝ้าพัฒนาการ มีนบุรี ลำลูกกา",
  },
  {
    title: "หลังคารั่วซึม มุงเมทัลชีททับกระเบื้องเดิมโดยไม่ต้องรื้อ",
    main: "หลังคารั่ว",
    secondary: ["หลังคารั่วซึม", "หลังคารั่ว ซ่อม", "หลังคารั่ว แก้ยังไง"],
    kind: "ความรู้",
    to: "งานต่อเติม",
    proof: "งานมุงเมทัลชีททับกระเบื้องลอนคู่",
  },
  {
    title: "ลาดยางมะตอยลานจอดรถ ขั้นตอนตั้งแต่บดอัดพื้นถึงเปิดใช้งาน",
    main: "ลาดยางมะตอย",
    secondary: ["ลาดยางมะตอย ราคา", "ลาดยางมะตอย ตารางเมตรละเท่าไหร่", "ลาดยางมะตอยหน้าบ้าน"],
    kind: "บริการ",
    to: "งานก่อสร้าง",
    proof: "ลานจอดรถลาดยาง 4 ไร่ ทองหล่อ",
  },
  {
    title: "รื้อบ้านไม้เก่า เก็บไม้ไว้ใช้หรือหักค่ารื้อ ตกลงก่อนเริ่มงาน",
    main: "รื้อบ้านไม้เก่า",
    secondary: ["รื้อบ้านไม้เก่า ราคา", "รื้อบ้านไม้เก่ามาสร้างใหม่", "รับรื้อถอนบ้านไม้"],
    kind: "ซื้อ",
    to: "งานรื้อถอน",
    proof: "ขอรูปงานรื้อบ้านไม้จากลูกค้า",
  },
  {
    title: "ม่านจีบ ม่านลอน ม่านม้วน ต่างกันอย่างไร เลือกตามห้อง",
    main: "ม่านจีบ ม่านลอน",
    secondary: ["ม่านจีบ ม่านลอน ต่างกันอย่างไร", "ม่านจีบหน้าต่าง", "ม่านจีบ ซ่อนราง"],
    kind: "ความรู้",
    to: "ผ้าม่าน",
    proof: "งานผ้าม่านบ้าน สำนักงาน โรงพยาบาล",
  },
];

const legend: [Kind, string][] = [
  ["ซื้อ", "คนกำลังหาผู้รับเหมาหรือเทียบราคา"],
  ["บริการ", "อธิบายงานที่บริษัททำ"],
  ["ความรู้", "คำถามทั่วไปก่อนตัดสินใจจ้าง"],
  ["กฎหมาย", "ใบอนุญาตและข้อกำหนดตามกฎหมาย"],
  ["แบรนด์", "ค้นชื่อบริษัทโดยตรง"],
];

export default function SeoKeywordReport() {
  return (
    <div className={s.page}>
      <header className={s.top}>
        <div className={s.wrap}>
          <Link href="/" className={s.brand}>
            <Image src="/logo.webp" alt="บริษัท นวิญญา 1979 จำกัด" width={44} height={44} />
            <span>นวิญญา 1979</span>
          </Link>
          <span className={s.edition}>ฉบับ ธ.ค. 2569</span>
        </div>
      </header>

      <main className={s.wrap}>
        <p className={s.eyebrow}>SEO · Keyword plan</p>
        <h1 className={s.h1}>แผนคีย์เวิร์ดของเว็บไซต์ นวิญญา 1979</h1>
        <p className={s.lead}>
          หน้านี้สรุปว่าแต่ละหน้าในเว็บรับคำค้นอะไร และบทความใหม่ 12 บทจะเขียนเพื่อคำค้นไหน ใช้เป็นกรอบเดียวกันระหว่างทีม นวิญญา 1979
          กับทีมทำเว็บ
        </p>

        <h2 className={s.h2}>หลักการเลือกคีย์เวิร์ด</h2>
        <div className={s.rules}>
          <div className={s.rule}>
            <b>1</b>
            <h3>หนึ่งคีย์เวิร์ดหลักต่อหนึ่งหน้า</h3>
            <p>แต่ละหน้าบริการรับคำค้นของงานตัวเอง หน้าในเว็บจะไม่แย่งอันดับกันเอง และ Google เข้าใจได้ชัดว่าคำไหนควรพาไปหน้าไหน</p>
          </div>
          <div className={s.rule}>
            <b>2</b>
            <h3>เริ่มจากคำที่คนพร้อมจ้าง</h3>
            <p>
              หน้าบริการจับคำอย่าง &ldquo;รับรื้อถอนอาคาร&rdquo; และ &ldquo;รับเหมาก่อสร้าง สมุทรปราการ&rdquo; ก่อน เพราะคนค้นคำเหล่านี้กำลังหาผู้รับเหมา
              ส่วนคำถามทั่วไปให้บทความรับไป
            </p>
          </div>
          <div className={s.rule}>
            <b>3</b>
            <h3>บทความเขียนจากงานที่บริษัททำจริง</h3>
            <p>ทั้ง 12 เรื่องอยู่ในบริการ 8 หมวดของบริษัท ไม่ซ้ำกับ 6 บทที่เผยแพร่แล้ว อ้างผลงานจริงในแกลเลอรี และทุกบทพาผู้อ่านไปหน้าบริการ</p>
          </div>
        </div>

        <h2 className={s.h2}>คีย์เวิร์ดหลักของแต่ละหน้า</h2>
        <div className={s.tableBox}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>คีย์เวิร์ด</th>
                <th>หน้าเป้าหมาย</th>
                <th>ประเภท</th>
                <th>เว็บที่แข่งอยู่ในคำนี้</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((p) => (
                <tr key={p.keywords}>
                  <td className={s.kw}>{p.keywords}</td>
                  <td>
                    {p.label}
                    <small>{p.path}</small>
                  </td>
                  <td>
                    <span className={s.tag}>{p.kind}</span>
                  </td>
                  <td>{p.rivals}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className={s.h2}>คีย์เวิร์ดของบทความ 12 บท</h2>
        <div className={s.tableBox}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>#</th>
                <th>ชื่อบทความ</th>
                <th>คีย์เวิร์ดหลัก</th>
                <th>คีย์เวิร์ดรอง</th>
                <th>ประเภท</th>
                <th>พาผู้อ่านไปที่</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((a, i) => (
                <tr key={a.main}>
                  <td className={s.num}>{i + 1}</td>
                  <td>
                    {a.title}
                    <small>หลักฐาน: {a.proof}</small>
                  </td>
                  <td className={s.kw}>{a.main}</td>
                  <td>
                    {a.secondary.map((k) => (
                      <span className={s.line} key={k}>
                        {k}
                      </span>
                    ))}
                  </td>
                  <td>
                    <span className={s.tag}>{a.kind}</span>
                  </td>
                  <td>{a.to}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.legend}>
          ประเภท:{" "}
          {legend.map(([k, v], i) => (
            <span key={k}>
              <b>{k}</b> {v}
              {i < legend.length - 1 && " · "}
            </span>
          ))}
        </p>

        <h2 className={s.h2}>บทความที่เผยแพร่แล้ว 6 บท</h2>
        <div className={s.tableBox}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>ชื่อบทความ</th>
                <th>คีย์เวิร์ดหลัก</th>
              </tr>
            </thead>
            <tbody>
              {published.map((p) => (
                <tr key={p.path}>
                  <td>
                    <Link href={p.path} className={s.link}>
                      {p.title}
                    </Link>
                  </td>
                  <td className={s.kw}>{p.keyword}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className={s.note}>
          ที่มาของข้อมูล: คีย์เวิร์ดรองมาจากคำที่ Google ประเทศไทยแนะนำขณะพิมพ์ (autocomplete) และเว็บคู่แข่งมาจากผลค้นหา Google ประเทศไทย
          (ไม่รวมโฆษณา) ตรวจเมื่อ 2 ธ.ค. 2569 ปริมาณการค้นหาต่อเดือนจะเพิ่มเมื่อมีข้อมูลจาก Google Search Console ครบ 28 วัน
        </p>
      </main>

      <footer className={s.foot}>
        <div className={s.wrap}>จัดทำสำหรับ บริษัท นวิญญา 1979 จำกัด (NAVINYA 1979 COMPANY LIMITED)</div>
      </footer>
    </div>
  );
}
