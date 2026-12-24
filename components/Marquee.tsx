import type { ReactNode } from "react";

interface MarqueeProps {
  render: (hidden: boolean) => ReactNode;
}

// Renders its content twice so the CSS scroll animation loops seamlessly.
export default function Marquee({ render }: MarqueeProps) {
  return (
    <div className="mq">
      <div className="mq-track">
        <div className="mq-g">{render(false)}</div>
        <div className="mq-g" aria-hidden="true">
          {render(true)}
        </div>
      </div>
    </div>
  );
}
