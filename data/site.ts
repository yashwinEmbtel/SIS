// Core business details used across the site.
export const site = {
  name: "Sacramento Immigration Services",
  shortName: "SIS",
  url: "https://sacramentoimmigrationservices.com",
  phone: "(916) 302-2900",
  phoneHref: "tel:+19163022900",
  location: "Sacramento, CA, US",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sacramento+Immigration+Services",
  mapEmbedUrl: "https://www.google.com/maps?q=Sacramento,+CA&z=11&output=embed",
  socials: {
    facebook: "https://www.facebook.com/sacramentoimmigrationservices/",
    linkedin: "https://www.linkedin.com/company/bay-area",
  },
  uscisUrl: "https://www.uscis.gov/",
  processingTimesUrl: "https://egov.uscis.gov/processing-times/",
  bbbUrl: "https://www.bbb.org/us/ca/fremont/profile/immigration-consultant/bay-area-immigration-services-1116-136893/#sealclick",
  designer: { name: "Embtel Solutions, Inc", url: "https://embtelsolutions.com" },
  whatsappUrl:
    "https://wa.me/19163022900?text=Hello%20Sacramento%20Immigration%20Services%2C%20I%20would%20like%20to%20inquire%20about%20immigration%20services.",
  tawk: {
    propertyId: process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID || "6ab40af23ebb55343ebcb310",
    widgetId: process.env.NEXT_PUBLIC_TAWK_WIDGET_ID || "1k37klhea",
  },
};
