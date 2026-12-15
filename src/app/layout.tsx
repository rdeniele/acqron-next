import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import CursorTrail from "@/components/CursorTrail";
import { faqs } from "@/data/faq";
import { services } from "@/data/services";

const raleway = localFont({
  src: "./fonts/raleway.ttf",
  variable: "--font-raleway",
  weight: "100 900",
  display: "swap",
});

const SITE = "https://www.acqron.com";
const TITLE = "Web Design & Development Company Philippines | Acqron";
const DESCRIPTION =
  "Acqron builds websites with SEO and AEO, business systems, web and mobile apps, and AI automation for small businesses and startups in the Philippines and US.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "web design and development Philippines",
    "web development company Philippines",
    "website design Bacolod",
    "Bacolod web developer",
    "custom web application development",
    "SEO-ready website development",
    "client portal development",
    "real estate website development",
    "law firm website design",
    "accounting firm website design",
    "custom software development Philippines",
    "mobile app development Philippines",
    "AI automation for small businesses",
    "answer engine optimization",
    "Acqron",
  ],
  authors: [{ name: "Acqron", url: SITE }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/brand/acqron-social.png", width: 1200, height: 630, alt: "Acqron" }],
    url: SITE,
    siteName: "Acqron",
    locale: "en_PH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/brand/acqron-social.png"],
  },
  metadataBase: new URL(SITE),
};

const ORG_ID = `${SITE}/#organization`;
const serviceId = (slug: string) => `${SITE}/#service-${slug}`;

const founders = [
  { id: `${SITE}/#ron-paragoso`, name: "Ron Paragoso", jobTitle: "Founder & CEO" },
  { id: `${SITE}/#stalingrad-dollosa`, name: "Stalingrad Dollosa", jobTitle: "Co-Founder & Software Engineer" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG_ID,
      name: "Acqron",
      url: SITE,
      logo: `${SITE}/brand/acqron-mark.png`,
      image: `${SITE}/brand/acqron-mark.png`,
      email: "info@acqron.com",
      description: DESCRIPTION,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bacolod City",
        addressRegion: "Negros Occidental",
        addressCountry: "PH",
      },
      foundingLocation: { "@type": "Place", name: "Bacolod City, Negros Occidental, Philippines" },
      areaServed: [
        { "@type": "Country", name: "Philippines" },
        { "@type": "Country", name: "United States" },
      ],
      knowsAbout: [
        "Web design",
        "Web development",
        "Website design for small businesses",
        "Search engine optimization",
        "Answer engine optimization",
        "Mobile app development",
        "AI automation",
        "Client portal development",
        "Real estate software",
        "Law firm practice management",
        "Accounting software",
        "Workflow automation",
        "Custom internal tools",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "info@acqron.com",
        availableLanguage: "English",
      },
      founder: founders.map((f) => ({ "@id": f.id })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Acqron web design, development, and software services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@id": serviceId(s.slug) },
        })),
      },
    },
    ...founders.map((f) => ({
      "@type": "Person",
      "@id": f.id,
      name: f.name,
      jobTitle: f.jobTitle,
      worksFor: { "@id": ORG_ID },
    })),
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Acqron",
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE}/#webpage`,
      url: SITE,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": ORG_ID },
    },
    ...services.map((s) => ({
      "@type": "Service",
      "@id": serviceId(s.slug),
      name: s.name,
      serviceType: s.name,
      description: s.description,
      provider: { "@id": ORG_ID },
      areaServed: ["Philippines", "United States"],
    })),
    {
      "@type": "FAQPage",
      "@id": `${SITE}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={raleway.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <CursorTrail />
        {children}
      </body>
    </html>
  );
}
