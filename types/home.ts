export type MuiIconName =
  | "calendar"
  | "mail"
  | "phone"
  | "whatsapp"
  | "work"
  | "greencard"
  | "temporary"
  | "other"
  | "employer"
  | "global"
  | "citizenship"
  | "countries"
  | "laptop"
  | "document";

export interface CtaButton {
  label: string;
  href: string;
  variant: "p" | "s" | "call" | "apply" | "wa";
  icon?: MuiIconName;
  external?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface HelpPathItem {
  icon: MuiIconName;
  title: string;
  text: string;
  gradient: string;
  image?: string;
  href: string;
}

export interface ReviewItem {
  name: string;
  source: string;
  text: string;
}

export interface VisaCategoryItem {
  tag: string;
  title: string;
  text: string;
  image?: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  text: string;
}

export interface WhyUsItem {
  mark: string;
  icon?: MuiIconName;
  title: string;
  text: string;
}

export interface CountryItem {
  name: string;
  code: string;
}

export interface FaqItem {
  q: string;
  a: string;
}
