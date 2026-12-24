import type { FooterLink } from "@/types/home";

// Footer content. Use **bold** and [text](url) only where richText is applied.
export const footerAbout =
  "Sacramento Immigration Services provides specialized help to the corporate sector in their immigrant and non-immigrant visa petitions. Our business specializes in the preparation of the paperwork and documents needed to obtain visas. We are not attorneys and do not give legal advice.";

export const quickLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "Firm Profile", href: "/firm-profile" },
  { label: "Office Locations", href: "/office-location" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Contact Us", href: "/contact" },
  { label: "Links", href: "/links" },
];

export const whatWeDo: FooterLink[] = [
  "Family Based Immigration",
  "Employment Based Immigration",
  "Diversity Visa Lottery",
  "Immigration and Visa to Canada",
  "Temporary Visa",
  "Permanent Visa",
  "Work Visa",
  "Green Card",
  "Business Visa",
  "Pre-Processing of Visa",
].map((label) => ({ label, href: "/contact" }));

export const otherLinks: FooterLink[] = [
  "US Green Card Lottery",
  "E-Verify",
  "I-9 Verification",
  "Accounting Solutions",
  "SIS Global Mobility",
  "Blog",
].map((label) => ({ label, href: "/contact" }));

export const disclaimer =
  "Note: We are not attorneys in the U.S. Kindly do not depend upon us for legal advice. Our scope of services limits us to documentation for immigration petitions.";

export const copyright =
  "Copyright © 2025 Bay Area Immigration Services – DBA Sacramento Immigration Services";
