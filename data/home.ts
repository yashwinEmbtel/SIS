import type {
  CtaButton,
  StatItem,
  HelpPathItem,
  ReviewItem,
  VisaCategoryItem,
  HowItWorksStep,
  WhyUsItem,
  CountryItem,
  FaqItem,
} from "@/types/home";

// Homepage content. Text supports **bold** and [label](url) via utils/richText.

export const heroCtas: CtaButton[] = [
  { label: "Book Discovery Call", icon: "calendar", href: "/contact", variant: "p" },
  { label: "Contact Us", icon: "mail", href: "/contact", variant: "apply" },
  { label: "Call (916) 302-2900", icon: "phone", href: "tel:+19163022900", variant: "call" },
  { label: "WhatsApp", icon: "whatsapp", href: "https://wa.me/19163022900", variant: "wa", external: true },
];

export const hero = {
  badge: "IMMIGRATION CONSULTING & DOCUMENT PREPARATION · SINCE 2006",
  titleLead: "Top Rated",
  titleAccent: "Immigration Services Provider in Sacramento",
  paragraphs: [
    "We help turn your dream into reality, assisting you every step of the way. Our rates are affordable and our services are more than expected.",
    "From work visas and green cards to business visas and I-9 verification, we prepare and organize the documents your petition needs. **Clear guidance, no overload.**",
  ],
  stats: [
    { value: "17+", label: "Years of experience" },
    { value: "13", label: "Destination countries" },
    { value: "12+", label: "Client testimonials" },
    { value: "$100", label: "Consultation, credited" },
  ] as StatItem[],
  chips: [
    "**H-1B** L-1 · O-1 · J-1 · TN · E-3",
    "**EB-1** · EB-5 · Green Card Lottery",
    "I-9 & E-Verify",
    "IT & Health Care",
  ],
  freshness: "Rules change often, so please confirm every requirement on the official [USCIS](https://www.uscis.gov/) website.",
};

export const highlights: string[] = [
  "**Top Rated** Immigration Services Provider",
  "**17+ Years** Since 2006",
  "Immigrant & Non-Immigrant Visa Documentation",
  "**13** Destination Countries",
  "IT & Health Care Professionals",
  "Serving **Sacramento** & the Bay Area",
];

export const about = {
  eyebrow: "About us",
  title: "A Sacramento Immigration Services Provider Trusted Since 2006",
  paragraphs: [
    "Founded in 2006, Sacramento Immigration Services has been offering immigration assistance to individuals worldwide for over 17 years. We started by helping people immigrate to the US and Canada. Gradually our scope of services increased to many other countries, including Australia, New Zealand, Ireland, Singapore, France, Germany and Belgium.",
    "Our expertise lies in immigrant and nonimmigrant visa documentation. We have earned expertise in Work Visas for the US, classified into H-1B, L-1A, L-1B, O-1, J-1, TN and E-3, and we mainly work with clients from the IT and Health Care fields.",
    "Besides Work Visas and Green Cards, we also file applications for various non-immigrant visas such as E-1, E-2 (treaty traders), B-1, B-2 (business), C-1, C-2 (transit) and K-1 (fiancé). Sacramento Immigration Services is not a law firm; government filing fees are paid separately and official forms are free at [uscis.gov](https://www.uscis.gov/).",
  ],
  rating: { title: "Highly rated by clients", subtitle: "Reviews on Google & Facebook", linkLabel: "Read reviews →", href: "#reviews" },
  bullets: [
    "H-1B, L-1, O-1, J-1, TN & E-3 work visas",
    "EB-1A, EB-1B, EB-1C & EB-5 green cards",
    "E-1, E-2, B-1, B-2, C-1, C-2 & K-1 visas",
    "I-9 verification & E-Verify for employers",
  ],
  cta: { label: "More About Our Firm →", href: "/firm-profile" },
  badge: { title: "17+ years", text: "Sacramento · Since 2006" },
  imageText: "SIS",
};

export const whatWeDo = {
  eyebrow: "Immigration services in Sacramento & the Bay Area",
  title: "What We Do, and Don't Do",
  intro:
    "Our business specializes in the preparation of the paperwork and documents needed to obtain visas. Once the petition has been carefully prepared and edited, we submit the documentation packet to U.S. Citizenship & Immigration Services (USCIS). We provide specialized, organized support to individuals, families, and the corporate sector.",
  doHeading: "We Do",
  doSubheading: "Document preparation & petition support",
  dontHeading: "We Don't",
  dontSubheading: "Clear legal & agency boundaries",
  rows: [
    {
      does: "Prepare and organize the paperwork needed for immigrant and non-immigrant visa petitions",
      doesnt: "Act as attorneys, represent clients in court, or give legal advice",
    },
    {
      does: "Support corporate petitions for H-1B, L-1, O-1, J-1, TN and E-3 workers",
      doesnt: "Guarantee visa approval, a specific processing time, or an agency outcome",
    },
    {
      does: "Review your situation in a detailed consultation ($100, credited toward our service if you proceed)",
      doesnt: "Replace the government's own rules — always verify official requirements with USCIS",
    },
    {
      does: "Submit the finished, thoroughly reviewed documentation packet to USCIS",
      doesnt: "Collect government filing fees as our own (official forms are free at uscis.gov)",
    },
    {
      does: "Assist employers with Form I-9 verification, E-Verify, and global mobility packets",
      doesnt: "Provide tax, financial, or legal counsel outside documentation preparation",
    },
  ],
  closing: "Not sure which route fits your situation? Book a discovery call or contact us and we'll explain the options and documents you'll need.",
  ctaLabel: "Book Discovery Call",
};

export const helpPaths = {
  eyebrow: "Start here",
  title: "What Do You Need Help With?",
  items: [
    { icon: "work", title: "Work in the U.S.", text: "H-1B, L-1, O-1, J-1, TN and E-3 work visas for professionals and the companies that hire them.", gradient: "#f6c58e,#e98f6b", image: "/images/card-work-visa.jpg" },
    { icon: "greencard", title: "Get a green card", text: "EB-1A, EB-1B, EB-1C, EB-5 and the US Green Card Lottery, plus other routes to permanent residence.", gradient: "#cfe3c4,#8fbf86", image: "/images/card-green-card.jpg" },
    { icon: "temporary", title: "Temporary visas", text: "Non-immigrant visas used to enter the U.S. for work, business or short stays.", gradient: "#f3d9a6,#d9a074", image: "/images/card-temporary-visa.jpg" },
    { icon: "other", title: "Other visa categories", text: "E-1, E-2, B-1, B-2, C-1, C-2 and K-1 fiancé visas.", gradient: "#cfdde9,#8fa9c7", image: "/images/card-business-visa.jpg" },
    { icon: "employer", title: "Employer services", text: "Form I-9 verification and E-Verify support for HR teams.", gradient: "#f4d2c4,#d99a85", image: "/images/card-employer-i9.jpg" },
    { icon: "global", title: "SIS Global Mobility", text: "Coordinated documentation support for companies moving talent across borders.", gradient: "#cfd6ea,#9aa6d6", image: "/images/card-global-mobility.jpg" },
    { icon: "citizenship", title: "US Citizenship", text: "Guidance and paperwork for those ready to become U.S. citizens.", gradient: "#c9e3e3,#86bdbd", image: "/images/card-citizenship.jpg" },
    { icon: "countries", title: "Visas to other countries", text: "Canada, Australia, New Zealand, Ireland, Singapore, France, Germany and more.", gradient: "#f6c58e,#e98f6b", image: "/images/card-other-countries.jpg" },
  ].map((i) => ({ ...i, href: "/contact" })) as HelpPathItem[],
};

export const reviews = {
  eyebrow: "Client reviews",
  title: "What Our Clients Say",
  subtitle: "We value our clients’ feedback. Your satisfaction is our priority.",
  items: [
    { name: "Krathik Rodriguez", source: "Facebook", text: "I had opportunity to work with Sacramento Immigration services this year related to my work authorization and they were able to help me succeed in it. So 5/5 stars is my rating." },
    { name: "Chattrue Sath", source: "Google", text: "Thanks to Sacramento Immigration Services. Got my work done in a timely manner. Very Professional. Asked for only required docs. Friendly staff. Would recommend this place." },
    { name: "Ankush Nawla", source: "Facebook", text: "Sacramento Immigration Services Provides Excellent Services. Upto to the Mark, completely fulfill the commitment." },
    { name: "Ài Blonde", source: "Facebook", text: "I highly recommend this office. The staff are very friendly, organized and knowledgeable. I have nothing but positive things to say about them!" },
    { name: "Daniel Nash", source: "Facebook", text: "Excellent!! I was looking this types of services that you offer." },
    { name: "Shivani Seth", source: "Google", text: "The Services are so good, I am happy with services." },
    { name: "Selim Zaman", source: "Google", text: "Excellent service and professional, friendly staff. They are experienced and knowledgeable on various visa categories, and can work out the best visa solution for qualified applicants." },
    { name: "Samantha Keh", source: "Google", text: "I needed my I-9 to be verified by an immigration consultant as part of new hire pre-boarding process. The office staff were very friendly and courteous. The entire process was completed smoothly." },
    { name: "Anna Zaslavsky", source: "Google", text: "I had a great experience with my I-9, very professional and they were able to send off my verified form to my HR department. The staff was helpful and available, definitely recommend to anyone who needs remote I-9 verification." },
    { name: "Husam Ali", source: "Google", text: "Usha, thank you very much for the work, the owner of the office, Alka, thank you for her outstanding staff, and finally, Usha, thank you very much." },
    { name: "Khaja Hussain", source: "Google", text: "They are helpful, they did my GC and other related paper work. Office staff would promptly respond to texts, emails and phone calls for any queries regarding your service." },
    { name: "Dennis Sharma", source: "Google", text: "We found Sacramento Immigration a very professional and well managed agency run by a very capable leader Alka Madan. We had acquired their service to apply for green card on exceptional musical artist category and they delivered it in specified period. We are very happy with their service." },
  ] as ReviewItem[],
};

export const visaCategories = {
  eyebrow: "Visa categories",
  title: "The right path for your situation",
  subtitle: "Whether you are sponsoring talent or applying for your own visa, we support you with complete documentation at every step.",
  linkLabel: "Explore services →",
  items: [
    { tag: "Temporary", title: "Temporary Visa", text: "The non immigrant visa type covers a broad range of visas used to enter the U.S. for work.", image: "/images/card-temporary-visa.jpg" },
    { tag: "Permanent", title: "Permanent Visa", text: "For people to settle down in the United States by obtaining legal permanent residency.", image: "/images/card-green-card.jpg" },
    { tag: "Business", title: "Business Visa", text: "Short business visits to the U.S. for reasons like conferences.", image: "/images/card-business-visa.jpg" },
    { tag: "Work", title: "Work Visa", text: "Start working in the U.S. in a variety of available fields and professions.", image: "/images/card-work-visa.jpg" },
    { tag: "Green Card", title: "EB-5 Investor", text: "Permanent residency through qualifying investment.", image: "/images/card-global-mobility.jpg" },
    { tag: "Green Card", title: "EB1-A, EB1-B & EB1-C", text: "Extraordinary ability, outstanding researchers and multinational managers.", image: "/images/card-citizenship.jpg" },
    { tag: "Services", title: "US Green Card Lottery", text: "Assistance with the Diversity Visa Lottery application.", image: "/images/card-other-countries.jpg" },
    { tag: "Employer", title: "I-9 Verification & E-Verify", text: "Employment verification support for U.S. employers.", image: "/images/card-employer-i9.jpg" },
  ] as VisaCategoryItem[],
};

export const howItWorks = {
  eyebrow: "How it works",
  title: "How We Work With You",
  steps: [
    { number: "01", title: "Contact us", text: "Reach out by form, email or phone and tell us your goal." },
    { number: "02", title: "Consultation", text: "A detailed $100 consultation, credited toward our service if you proceed." },
    { number: "03", title: "Documents", text: "We prepare, edit and organize your petition paperwork." },
    { number: "04", title: "Submission to USCIS", text: "We submit the documentation packet and keep you updated." },
  ] as HowItWorksStep[],
  note: "Timelines depend on the agency, not on us. [Check current USCIS processing times →](https://egov.uscis.gov/processing-times/)",
};

export const helpBanner = {
  title: "Not sure which visa or green card fits you?",
  buttons: [
    { label: "Book Discovery Call", icon: "calendar", href: "/contact", variant: "p" },
    { label: "WhatsApp", icon: "whatsapp", href: "https://wa.me/19163022900", variant: "wa" },
  ] as CtaButton[],
};

export const whyUs = {
  eyebrow: "Why SIS",
  title: "Why Clients Choose Sacramento Immigration Services",
  items: [
    { mark: "2006", title: "17+ years", text: "Helping clients since 2006." },
    { mark: "13", title: "Countries", text: "Popular destinations from the U.S. to Singapore." },
    { mark: "12+", title: "Client reviews", text: "Written by real clients on Google and Facebook." },
    { mark: "$100", title: "Credited consultation", text: "Applied toward your service if you proceed." },
    { mark: "💻", icon: "laptop", title: "IT & Health Care", text: "Deep experience with work visas in these fields." },
    { mark: "📄", icon: "document", title: "Documentation focus", text: "Prepared, edited and submitted to USCIS." },
  ] as WhyUsItem[],
};

export const expertLetters = {
  eyebrow: "Extraordinary ability",
  title: "Independent Expert Letters, Not Templates",
  text: "For EB-1A, O-1 and EB-2 NIW cases, letters from respected people in your field often carry the most weight. SIS works with a network of **350+ independent university professors and industry experts**. We share your record with suitable experts; each reviews it independently and decides for themselves whether to write.",
  buttons: [
    { label: "EB-1A Green Card →", href: "/contact", variant: "s" },
    { label: "O-1 Visa →", href: "/contact", variant: "s" },
    { label: "EB-2 NIW →", href: "/contact", variant: "s" },
  ] as CtaButton[],
};

export const countries = {
  eyebrow: "Popular destinations",
  title: "Select the country of your choice",
  subtitle: "We prepare immigration documentation for clients relocating to the U.S. and a growing list of other countries worldwide.",
  tagline: "Visa & documentation support",
  linkLabel: "Apply Now →",
  items: [
    { name: "New Zealand", code: "nz" }, { name: "Ireland", code: "ie" }, { name: "Singapore", code: "sg" },
    { name: "France", code: "fr" }, { name: "Germany", code: "de" }, { name: "United Kingdom", code: "gb" },
    { name: "Canada", code: "ca" }, { name: "Australia", code: "au" }, { name: "India", code: "in" },
    { name: "China", code: "cn" }, { name: "Philippines", code: "ph" }, { name: "South Africa", code: "za" },
    { name: "United States", code: "us" },
  ] as CountryItem[],
};

export const updates = {
  eyebrow: "What is happening?",
  title: "Latest Immigration Updates",
  linkLabel: "Read guide →",
  allLabel: "All articles →",
  items: [
    "H-1B FY2027: What Sacramento Employers and Applicants Need to Know Right Now",
    "Alternatives for Nonimmigrant Workers Facing Termination: How to Continue Your Stay in the United States?",
    "How Long an H-1B Worker Can Stay in the United States",
  ].map((title) => ({ title, href: "/blog" })),
};

export const faq = {
  eyebrow: "Questions & answers",
  title: "Questions About",
  titleAccent: "SIS",
  subtitle: "Direct, factual answers about Sacramento Immigration Services, visa documentation, fees, and USCIS timelines.",
  items: [
    {
      q: "What immigration document services does Sacramento Immigration Services (SIS) provide?",
      a: "Sacramento Immigration Services (SIS) prepares and organizes immigrant and non-immigrant visa documentation packets for individuals, families, and corporate employers. Since 2006, our Sacramento team has supported U.S. work visas (H-1B, L-1A, L-1B, O-1, J-1, TN, E-3), employment-based green cards (EB-1A, EB-1B, EB-1C, EB-2 NIW, EB-5), Diversity Visa Lottery entries, E-1/E-2, B-1/B-2, C-1/C-2, K-1 fiancé visas, Form I-9 & E-Verify, and U.S. citizenship paperwork.",
    },
    {
      q: "Is Sacramento Immigration Services a law firm or immigration attorney?",
      a: "No. Sacramento Immigration Services is an immigration consulting and document preparation provider, not a law firm, and we do not provide legal advice or legal representation. Government filing fees are paid separately, and official USCIS forms are available for free at uscis.gov.",
    },
    {
      q: "How much does an initial consultation with Sacramento Immigration Services cost?",
      a: "A detailed initial consultation with Sacramento Immigration Services costs $100, and the full $100 is credited toward our service fee if you proceed with us. During the session, we review your immigration goal, explain documentation requirements, and outline next steps.",
    },
    {
      q: "Does SIS help IT, healthcare, and corporate employers in Sacramento and Northern California?",
      a: "Yes. SIS specializes in supporting IT professionals, healthcare workers, and corporate HR teams across Sacramento, the Bay Area, and Northern California with H-1B, L-1, O-1, TN, and green card petition paperwork, as well as Form I-9 verification, E-Verify compliance, and Global Mobility documentation.",
    },
    {
      q: "Does Sacramento Immigration Services help with independent expert letters for EB-1A, O-1, and EB-2 NIW?",
      a: "Yes. For extraordinary ability and National Interest Waiver petitions (EB-1A, O-1, EB-2 NIW), SIS works with a network of 350+ independent university professors and industry experts. We share your record with suitable experts, who each review it independently and decide whether to write a letter.",
    },
    {
      q: "Which countries does Sacramento Immigration Services support besides the United States?",
      a: "In addition to U.S. immigration documentation, SIS assists clients with immigration and visa documentation for 13 destination countries, including Canada, Australia, New Zealand, Ireland, Singapore, France, Germany, and Belgium.",
    },
    {
      q: "How long does a U.S. visa or green card application take?",
      a: "Processing times depend entirely on U.S. Citizenship and Immigration Services (USCIS) and the relevant government agency, not on SIS. No provider can guarantee approval or a specific timeline, and you can check current estimates on the official USCIS Processing Times website.",
    },
    {
      q: "How do I contact or book a consultation with Sacramento Immigration Services?",
      a: "You can book a discovery call through our contact page, call (916) 302-2900, email info@sacramentoimmigrationservices.com, or message us on WhatsApp. Tell us your current status and destination goal, and our team will guide you on the documents needed to get started.",
    },
  ] as FaqItem[],
  buttons: [
    { label: "Book Discovery Call", icon: "calendar", href: "/contact", variant: "p" },
    { label: "Call (916) 302-2900", icon: "phone", href: "tel:+19163022900", variant: "s" },
  ] as CtaButton[],
};

export const cities = {
  eyebrow: "Service area",
  title: "Popular Cities Near Sacramento",
  items: "Antioch,Belmont,Berkeley,Burlingame,Campbell,Concord,Cupertino,Daly City,Danville,Dublin,Emeryville,Fremont,Half Moon Bay,Hayward,Hillsborough,Lafayette,Livermore,Los Altos,Los Gatos,Menlo Park,Mill Valley,Millbrae,Milpitas,Mountain View,Newark,Novato,Oakland,Orinda,Pacifica,Palo Alto,Petaluma,Piedmont,Redwood City,Richmond,San Bruno,San Carlos,San Francisco,San Jose,San Leandro,San Mateo,San Pablo,San Rafael,San Ramon,Santa Rosa,Saratoga,South San Francisco,Sunnyvale,Union City,Vallejo,Walnut Creek".split(","),
};

export const finalCta = {
  title: "Ready to Take the Next Step?",
  text: "Book a free 30-minute discovery call. Tell us your goal, and we'll explain your options plainly and what you'll need.",
  buttons: [
    { label: "Book Discovery Call", icon: "calendar", href: "/contact", variant: "apply" },
    { label: "Contact Us", icon: "mail", href: "/contact", variant: "apply" },
    { label: "Call (916) 302-2900", icon: "phone", href: "tel:+19163022900", variant: "call" },
    { label: "WhatsApp", icon: "whatsapp", href: "https://wa.me/19163022900", variant: "wa", external: true },
  ] as CtaButton[],
  email: "info@sacramentoimmigrationservices.com",
  visit: "Visit: Sacramento, CA ·",
  directionsLabel: "Get driving directions",
};
