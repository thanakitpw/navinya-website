import { getSiteData } from "@/lib/site-data";
import { Icon } from "./icons";

export async function BottomBar() {
  const site = await getSiteData();
  const c = site.bottomBar;
  return (
    <nav className="bbar" aria-label="ติดต่อด่วน">
      <a href="/contact#quote" className="bb-quote" aria-label={site.nav.quote}>
        <Icon name="quote" />
        <span>{site.nav.quote}</span>
      </a>
      <a href={site.lineHref} target="_blank" rel="noopener noreferrer" className="bb-line" aria-label={c.line}>
        <Icon name="chat" />
        <span>{c.line}</span>
      </a>
      <a href={site.phoneHref} className="bb-phone" aria-label={c.phone}>
        <Icon name="phone" />
        <span>{c.phone}</span>
      </a>
      <a href={site.mapHref} target="_blank" rel="noopener noreferrer" className="bb-map" aria-label={c.map}>
        <Icon name="pin" />
        <span>{c.map}</span>
      </a>
      <a href={site.facebookHref} target="_blank" rel="noopener noreferrer" className="bb-fb" aria-label={c.facebook}>
        <Icon name="facebook" />
        <span>{c.facebook}</span>
      </a>
    </nav>
  );
}
