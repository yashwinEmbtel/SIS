import type { CSSProperties } from "react";
import SmartLink from "@/components/SmartLink";
import MuiIcon from "@/components/MuiIcon";
import type { CtaButton } from "@/types/home";

interface ButtonRowProps {
  buttons: CtaButton[];
  style?: CSSProperties;
}

export default function ButtonRow({ buttons, style }: ButtonRowProps) {
  return (
    <div className="btn-row" style={style}>
      {buttons.map((b) => (
        <SmartLink key={b.label} className={`cta ${b.variant}`} href={b.href} external={b.external}>
          {b.icon && <MuiIcon name={b.icon} sx={{ fontSize: 17 }} />}
          {b.label}
        </SmartLink>
      ))}
    </div>
  );
}
