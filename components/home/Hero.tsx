import { Fragment, type CSSProperties } from "react";
import ButtonRow from "@/components/ButtonRow";
import HeroStatsBar from "@/components/home/HeroStatsBar";
import richText from "@/utils/richText";
import { hero, heroCtas, highlights } from "@/data/home";

function HighlightGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="tk-group" aria-hidden={hidden || undefined}>
      {highlights.map((h) => (
        <Fragment key={h}>
          <span className="tk-item">{richText(h)}</span>
          <span className="tk-dot">·</span>
        </Fragment>
      ))}
    </div>
  );
}

const paraStyle: CSSProperties = { color: "#4d4540", fontSize: 14, maxWidth: 540 };

export default function Hero() {
  return (
    <section>
      <div className="hero" style={{ padding: "70px 70px 50px" }}>
        <div className="l">
          <span className="badge">{hero.badge}</span>
          <h1>
            {hero.titleLead} <span>{hero.titleAccent}</span>
          </h1>
          <div className="rule" />
          {hero.paragraphs.map((p, i) => (
            <p key={i} style={{ ...paraStyle, margin: i === 0 ? "0 0 10px" : "0 0 16px" }}>
              {richText(p)}
            </p>
          ))}
          <ButtonRow buttons={heroCtas} />
          <div className="chips" style={{ marginTop: 22 }}>
            {hero.chips.map((c) => (
              <span key={c} className="chip">
                {richText(c)}
              </span>
            ))}
          </div>
          <div className="fresh">{richText(hero.freshness)}</div>
        </div>
      </div>
      <HeroStatsBar />
      <div className="ticker" aria-label="Highlights">
        <div className="tk-track">
          <HighlightGroup />
          <HighlightGroup hidden />
        </div>
      </div>
    </section>
  );
}
