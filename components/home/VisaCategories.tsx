import Marquee from "@/components/Marquee";
import SmartLink from "@/components/SmartLink";
import { visaCategories } from "@/data/home";

export default function VisaCategories() {
  return (
    <section>
      <div className="sec" id="popular">
        <div className="car-head center">
          <div className="eyebrow">{visaCategories.eyebrow}</div>
          <h2>{visaCategories.title}</h2>
          <p>{visaCategories.subtitle}</p>
        </div>
        <Marquee
          render={(hidden) =>
            visaCategories.items.map((v) => (
              <div className="vcard" key={v.title}>
                <div
                  className="vi"
                  style={{
                    backgroundImage: v.image ? `url(${v.image})` : "linear-gradient(135deg,#5c0a0a,#9b1c1c)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <span className="vt">{v.tag}</span>
                </div>
                <div className="vb">
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                  <SmartLink className="vl" href="/contact" tabIndex={hidden ? -1 : undefined}>
                    {visaCategories.linkLabel}
                  </SmartLink>
                </div>
              </div>
            ))
          }
        />
      </div>
    </section>
  );
}
