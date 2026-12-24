import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/header.css";
import "@/styles/home.css";
import "@/styles/about.css";
import "@/styles/footer.css";
import "@/styles/globals.css";
import ThemeRegistry from "@/components/ThemeRegistry";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidgets from "@/components/ChatWidgets";
import ScrollAnimations from "@/components/ScrollAnimations";

export const metadata: Metadata = {
  metadataBase: new URL("https://sacramentoimmigrationservices.com"),
  title: "Top Rated Immigration Services Provider in Sacramento | SIS",
  description:
    "Sacramento Immigration Services helps with work visas, green cards, business visas and I-9 verification. Affordable rates and documentation support every step of the way.",
  icons: { icon: "/images/sis-favicon.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600&family=Poppins:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <ThemeRegistry>
          <Header />
          {children}
          <Footer />
          <ChatWidgets />
          <ScrollAnimations />
        </ThemeRegistry>
      </body>
    </html>
  );
}
