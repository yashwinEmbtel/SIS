import Marquee from "@/components/Marquee";
import SmartLink from "@/components/SmartLink";
import { countries } from "@/data/home";

export default function Countries() {
  return (
    <section>
      <div className="sec" id="countries">
        <div className="car-head center">
          <div className="eyebrow">{countries.eyebrow}</div>
          <h2>{countries.title}</h2>
          <p>{countries.subtitle}</p>
        </div>
        <Marquee
          render={(hidden) =>
            countries.items.map((c) => (
              <SmartLink key={c.code} className="ccard" href="/contact" tabIndex={hidden ? -1 : undefined}>
                <img decoding="async" src={`https://flagcdn.com/w160/${c.code}.png`} alt={`${c.name} flag`} loading="lazy" />
                <h3>{c.name}</h3>
                <p>{countries.tagline}</p>
                <b>{countries.linkLabel}</b>
              </SmartLink>
            ))
          }
        />
      </div>
    </section>
  );
}
