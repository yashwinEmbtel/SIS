import { Fragment } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import SmartLink from "@/components/SmartLink";
import { site } from "@/data/site";
import { topBarServices, mainNav } from "@/data/header";

function TickerGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="tg" aria-hidden={hidden || undefined}>
      {topBarServices.map((s) => (
        <Fragment key={s}>
          {s}
          <span>●</span>
        </Fragment>
      ))}
    </div>
  );
}

export default function Header() {
  let submenuId = 0;
  return (
    <header>
      <div className="sis-hd" role="banner">
        <div className="top">
          <div className="tick" aria-label="Services">
            <div className="tk">
              <TickerGroup />
              <TickerGroup hidden />
            </div>
          </div>
          <div className="tc">
            <div className="so">
              <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Icon name="facebook" />
              </a>
              <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Icon name="linkedin" />
              </a>
            </div>
            <a href={site.phoneHref}>
              <Icon name="phone" />
              {site.phone}
            </a>
            <a className="em" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
              <Icon name="pin" />
              {site.location}
            </a>
          </div>
        </div>
        <div className="bar">
          <Link className="brand" href="/" aria-label={`${site.name} - Home`}>
            <img src="/images/sis-logo.svg" alt={site.name} width={488} height={131} />
          </Link>
          <input type="checkbox" id="sisNav" aria-label="Toggle menu" />
          <label className="burger" htmlFor="sisNav" aria-label="Menu">
            <i />
            <i />
            <i />
          </label>
          <ul className="menu">
            {mainNav.map((item) => {
              if (!item.children) {
                return (
                  <li key={item.label}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                );
              }
              const id = `sisS${++submenuId}`;
              return (
                <li key={item.label} className="dd rel">
                  <a href={item.href}>{item.label}</a>
                  <input type="checkbox" className="tg-in" id={id} aria-label="Open submenu" />
                  <label className="arr" htmlFor={id} />
                  <ul className="sub sm">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <SmartLink href={c.href}>{c.label}</SmartLink>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
            <li className="mob">
              <Link className="cta" href="/contact">
                Book Discovery Call
              </Link>
              <a className="cta" href={site.phoneHref}>
                <Icon name="phone" /> Call {site.phone}
              </a>
            </li>
          </ul>
          <Link className="cta" href="/contact">
            Book Discovery Call
          </Link>
        </div>
      </div>
    </header>
  );
}
