import type { NavItem } from "@/types/home";

// Header content: scrolling top-bar services and main navigation.
export const topBarServices: string[] = [
  "Permanent Immigration (Green Cards)",
  "Business & Investor Immigration",
  "Other Services",
  "Employment Immigration",
  "Family Immigration",
  "Work Visas",
];

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Firm Profile", href: "/firm-profile" },
  {
    label: "Visas",
    href: "#",
    children: [
      { label: "Temporary Visa", href: "#" },
      { label: "Permanent Visa", href: "#" },
      { label: "Work Visa", href: "#" },
      { label: "Business Visa", href: "#" },
    ],
  },
  {
    label: "Green Cards",
    href: "#",
    children: [
      { label: "EB-5", href: "#" },
      { label: "EB1-A", href: "#" },
      { label: "EB1-B", href: "#" },
      { label: "EB1-C", href: "#" },
      { label: "US Green Card Lottery", href: "#" },
    ],
  },
  { label: "US Citizenship", href: "/us-citizenship" },
  {
    label: "Services",
    href: "#",
    children: [
      { label: "I-9 Verification", href: "#" },
      { label: "E-Verify", href: "#" },
      { label: "SIS Global Mobility", href: "#" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Office Locations", href: "/office-location" },
  { label: "Contact Us", href: "/contact" },
];
