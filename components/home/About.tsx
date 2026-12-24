import SmartLink from "@/components/SmartLink";
import richText from "@/utils/richText";
import { about } from "@/data/home";

export default function About() {
  return (
    <section className="about">
      <div className="sec">
        <div className="about-in">
          <div>
            <div className="eyebrow">{about.eyebrow}</div>
            <h2>{about.title}</h2>
            {about.paragraphs.map((p, i) => (
              <p key={i}>{richText(p)}</p>
            ))}
            <div className="bul">
              {about.bullets.map((b) => (
                <div key={b}>{b}</div>
              ))}
            </div>
            <SmartLink className="cta p" href={about.cta.href}>
              {about.cta.label}
            </SmartLink>
          </div>
          <div className="about-img">
            <img src="/images/about-sacramento.jpg" alt="Sacramento Immigration Services consultation" />
            <div className="abadge">
              <b>{about.badge.title}</b>
              {about.badge.text}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
