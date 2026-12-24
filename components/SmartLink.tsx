import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

const isExternal = (href: string): boolean => /^https?:\/\//.test(href);
const isNative = (href: string): boolean =>
  isExternal(href) || /^(tel|mailto):/.test(href) || href.startsWith("#");

export interface SmartLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  external?: boolean;
  children: ReactNode;
}

// Internal routes use next/link; http(s) links open in a new tab; tel/mailto/hash stay native.
export default function SmartLink({ href, external, children, ...rest }: SmartLinkProps) {
  if (isNative(href)) {
    const newTab = external ?? isExternal(href);
    return (
      <a href={href} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
