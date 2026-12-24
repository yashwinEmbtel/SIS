import Marquee from "@/components/Marquee";
import SmartLink from "@/components/SmartLink";
import MuiIcon from "@/components/MuiIcon";
import { helpPaths } from "@/data/home";

export default function HelpPaths() {
  return (
    <section>
      <div className="sec" id="paths" style={{ paddingTop: 36 }}>
        <div className="eyebrow">{helpPaths.eyebrow}</div>
        <h2>{helpPaths.title}</h2>
        <div style={{ marginTop: 14 }} />
        <Marquee
          render={(hidden) =>
            helpPaths.items.map((p) => (
              <SmartLink
                key={p.title}
                className="icard"
                href={p.href}
                tabIndex={hidden ? -1 : undefined}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div
                  className="ph"
                  style={{
                    backgroundImage: p.image ? `url(${p.image})` : `linear-gradient(135deg,${p.gradient})`,
                  }}
                >
                  <span className="ic"><MuiIcon name={p.icon} sx={{ fontSize: 18 }} /></span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <p style={{ color: "var(--m)", fontSize: 12.5, margin: "6px 0 0" }}>
                  <b>Explore →</b>
                </p>
              </SmartLink>
            ))
          }
        />
      </div>
    </section>
  );
}
