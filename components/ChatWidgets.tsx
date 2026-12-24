"use client";

import Script from "next/script";
import { site } from "@/data/site";

const WA_NUMBER = "19163022900";

const WA_TOPICS = [
  { label: "H-1B / work visa", message: "Hello, I need help with H-1B / work visa" },
  { label: "Green card (EB-1A, EB-2 NIW)", message: "Hello, I need help with Green card (EB-1A, EB-2 NIW)" },
  { label: "Family immigration", message: "Hello, I need help with Family immigration" },
  { label: "Something else", message: "Hello, I have a question about immigration services" },
] as const;

function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.6-.3z" />
    </svg>
  );
}

function waHref(text: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export default function ChatWidgets() {
  const { propertyId, widgetId } = site.tawk;
  const hasTawk = Boolean(propertyId && widgetId);

  return (
    <>
      <div className="sis-wa">
        <input type="checkbox" id="sis-wa-toggle" className="t" aria-label="Chat with us on WhatsApp" />
        <label className="b" htmlFor="sis-wa-toggle" data-tip="Chat with us on WhatsApp" aria-label="Chat with us on WhatsApp">
          <WaIcon />
        </label>
        <div className="p" role="dialog" aria-label="Chat with us on WhatsApp">
          <div className="h">
            <span className="a"><WaIcon /></span>
            <div>
              <b>{site.name}</b>
              <small>We&apos;re here to help</small>
            </div>
            <label className="x" htmlFor="sis-wa-toggle" aria-label="Close chat">&times;</label>
          </div>
          <div className="bd">
            <div className="m">Hello! How can we help you today? Choose a topic or start a chat.</div>
            <div className="q">
              {WA_TOPICS.map((t) => (
                <a key={t.label} href={waHref(t.message)} target="_blank" rel="noopener noreferrer">
                  {t.label}
                </a>
              ))}
            </div>
          </div>
          <a
            className="go"
            href={waHref(`Hello, I would like to talk to ${site.name}`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WaIcon />
            Start WhatsApp chat
          </a>
        </div>
      </div>

      {hasTawk && (
        <Script
          id="tawk-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              Tawk_API.onLoad = function(){
                if (typeof Tawk_API.minimize === "function") {
                  Tawk_API.minimize();
                }
              };
              (function(){
                var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
                s1.async=true;
                s1.src='https://embed.tawk.to/${propertyId}/${widgetId}';
                s1.charset='UTF-8';
                s1.setAttribute('crossorigin','*');
                s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        />
      )}
    </>
  );
}
