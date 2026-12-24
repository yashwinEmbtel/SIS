import Link from "next/link";
import Icon from "@/components/Icon";
import SmartLink from "@/components/SmartLink";
import { site } from "@/data/site";
import { footerAbout, quickLinks, whatWeDo, otherLinks, disclaimer, copyright } from "@/data/footer";
import type { FooterLink } from "@/types/home";

function LinkList({ items }: { items: FooterLink[] }) {
  return (
    <ul>
      {items.map((l) => (
        <li key={l.label}>
          <SmartLink href={l.href}>{l.label}</SmartLink>
        </li>
      ))}
    </ul>
  );
}

function ContactLinks() {
  return (
    <>
      <a href={site.phoneHref}>
        <Icon name="phone" />
        {site.phone}
      </a>
      <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
        <Icon name="pin" />
        Get Driving Directions
      </a>
    </>
  );
}

export default function Footer() {
  return (
    <footer className="sis-ft" role="contentinfo">
      <div className="ft-top">
        <div
          className="talk"
          style={{
            padding: 0,
            textAlign: "left",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: 14,
          }}
        >
          <div>
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#ffd9c9",
                marginBottom: 6,
              }}
            >
              Direct Support
            </p>
            <h2 style={{ fontSize: 28, marginBottom: 8, lineHeight: 1.2 }}>Talk to us</h2>
            <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.88)", lineHeight: 1.6, maxWidth: 480 }}>
              Speak directly with our Sacramento documentation team — by phone, in person, or on social.
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", marginTop: 4 }}>
            <a
              href={site.phoneHref}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#ffffff",
                color: "#5c0a0a",
                fontWeight: 600,
                borderRadius: "30px",
                padding: "10px 20px",
                fontSize: 13.5,
                boxShadow: "0 6px 18px rgba(0,0,0,0.18)",
              }}
            >
              <Icon name="phone" />
              {site.phone}
            </a>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(255,255,255,0.14)",
                border: "1px solid rgba(255,255,255,0.28)",
                borderRadius: "30px",
                padding: "10px 20px",
                fontSize: 13.5,
                fontWeight: 500,
              }}
            >
              <Icon name="pin" />
              Get Driving Directions
            </a>
          </div>

          <div className="so" style={{ marginTop: 4, gap: 10, justifyContent: "flex-start" }}>
            <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <span className="ic">
                <Icon name="facebook" />
              </span>
            </a>
            <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <span className="ic">
                <Icon name="linkedin" />
              </span>
            </a>
          </div>
        </div>

        <iframe
          className="map"
          style={{ width: "100%", height: "100%", minHeight: 250, margin: 0 }}
          title={`${site.name} location map`}
          src={site.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <div className="cols">
        <div>
          <Link className="logo" href="/" aria-label={`${site.name} - Home`}>
            <img src="/images/sis-logo-light.svg" alt={site.name} width={500} height={135} />
          </Link>
          <h3>About Us</h3>
          <p>{footerAbout}</p>
          <h3>Talk to Us</h3>
          <div className="tlk">
            <ContactLinks />
          </div>
        </div>
        <div>
          <h3>Quick Links</h3>
          <LinkList items={quickLinks} />
        </div>
        <div>
          <h3>What We Do</h3>
          <LinkList items={whatWeDo} />
        </div>
        <div>
          <h3>Others</h3>
          <LinkList items={otherLinks} />
        </div>
        <div>
          <h3>We&apos;re Social</h3>
          <ul className="sm">
            <li>
              <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer">
                <span className="ic">
                  <Icon name="facebook" />
                </span>
                Facebook
              </a>
            </li>
            <li>
              <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer">
                <span className="ic">
                  <Icon name="linkedin" />
                </span>
                LinkedIn
              </a>
            </li>
          </ul>
          <h3 className="seal-h">Business Seal</h3>
          <div className="seal">
            <a href="https://www.dmca.com/" target="_blank" rel="noopener noreferrer" aria-label="DMCA.com Protection Status">
              <svg viewBox="0 0 180 34" width={160} height={30} role="img" aria-label="DMCA Protected" style={{ width: 160, height: 30, stroke: "none" }}>
                <rect x="1" y="1" width="178" height="32" rx="3" fill="#f2d03b" stroke="#c89d14" strokeWidth="2" />
                <rect x="4" y="4" width="54" height="26" rx="2" fill="#f8df66" />
                <rect x="61" y="4" width="115" height="26" rx="2" fill="#f2d03b" />
                <line x1="59.5" y1="3" x2="59.5" y2="31" stroke="#c89d14" strokeWidth="1.5" />
                <text x="31" y="21.5" textAnchor="middle" fill="#2b2100" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="800" letterSpacing="0.5">DMCA</text>
                <text x="118.5" y="21.5" textAnchor="middle" fill="#2b2100" fontFamily="Arial, sans-serif" fontSize="12.5" fontWeight="800" letterSpacing="0.8">PROTECTED</text>
              </svg>
            </a>
          </div>
          <div className="askai">
            <h3>Ask AI about {site.name}</h3>
            <div className="ai">
              <a href={`https://chatgpt.com/?q=${encodeURIComponent(`Tell me about ${site.name} (${site.url})`)}`} target="_blank" rel="noopener noreferrer" aria-label="Ask ChatGPT" title="Ask ChatGPT">
                <svg viewBox="0 0 24 24" style={{ fill: "#10a37f" }} aria-hidden="true">
                  <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.06v5.58a4.5 4.5 0 0 1-4.49 4.49zM3.6 18.3a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.9a4.5 4.5 0 0 1-6.14-1.6zM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9zm16.6 3.85L13.1 8.36l2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.67a.79.79 0 0 0-.4-.67zm2.01-3.02-.14-.08-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.79.79 0 0 0-.39.68zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5z" />
                </svg>
              </a>
              <a href={`https://claude.ai/new?q=${encodeURIComponent(`Tell me about ${site.name} (${site.url})`)}`} target="_blank" rel="noopener noreferrer" aria-label="Ask Claude" title="Ask Claude">
                <svg viewBox="0 0 24 24" style={{ fill: "#d97757" }} aria-hidden="true">
                  <path d="M12 2l1.6 6.2L19 4.2l-3.5 5.4L22 10.5l-6.2 1.6L19.8 18l-5.5-3.4L13.5 22l-1.5-6.2L6.5 19.8l3.4-5.5L2 13.5l6.2-1.6L4.2 6.5l5.4 3.4L12 2z" />
                </svg>
              </a>
              <a href={`https://www.perplexity.ai/search?q=${encodeURIComponent(`Tell me about ${site.name} (${site.url})`)}`} target="_blank" rel="noopener noreferrer" aria-label="Ask Perplexity" title="Ask Perplexity">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ fill: "none", stroke: "#20808d" }} aria-hidden="true">
                  <path d="M12 2v20M5 6l7 6 7-6M5 18l7-6 7 6M5 6v12M19 6v12" />
                </svg>
              </a>
              <a href={`https://gemini.google.com/app?q=${encodeURIComponent(`Tell me about ${site.name} (${site.url})`)}`} target="_blank" rel="noopener noreferrer" aria-label="Ask Gemini" title="Ask Gemini">
                <svg viewBox="0 0 24 24" style={{ fill: "#7b61ff" }} aria-hidden="true">
                  <path d="M12 2c.4 5.2 4.8 9.6 10 10-5.2.4-9.6 4.8-10 10-.4-5.2-4.8-9.6-10-10 5.2-.4 9.6-4.8 10-10z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="all">
        <Link className="allbtn" href="/contact">
          All Services →
        </Link>
      </div>
      <div className="note">{disclaimer}</div>
      <div className="copy">
        {copyright} · Designed by{" "}
        <a href={site.designer.url} target="_blank" rel="noopener noreferrer">
          {site.designer.name}
        </a>
      </div>
    </footer>
  );
}
