import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

/* Vendor stylesheets copied verbatim from the original HTML template.
   They resolve their internal font/image references relative to
   public/assets/css (e.g. ../webfonts, ../../assets/images). */
import "../../public/assets/css/bootstrap.min.css";
import "../../public/assets/css/all.min.css";
import "../../public/assets/css/animate.css";
import "../../public/assets/css/magnific-popup.css";
import "../../public/assets/css/meanmenu.css";
import "../../public/assets/css/swiper-bundle.min.css";
import "../../public/assets/css/nice-select.css";
import "../../public/assets/css/main.css";

/* Vakvani design system — loaded LAST so it wins the cascade. */
import "./vakvani.css";

const APP_URL =
  process.env.APP_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  "https://vakhvani.com";

const LOGO_PATH =
  "/assets/aistudio/Gemini_Generated_Image_9fld2s9fld2s9fld_dfbb5160.jpeg";

const SEO_TITLE = "Vak Vāṇī (Vakhvani) – AI Voice Language Learning App";
const SEO_DESCRIPTION =
  "Master speaking, reading, listening, and writing in any language with Vak Vāṇī: live AI voice coach, word games, courses, IELTS & PTE prep, and BYOK.";

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  applicationName: "Vak Vāṇī (Vakhvani)",
  keywords: [
    "Vak Vāṇī",
    "Vakhvani",
    "Vak Vani",
    "AI language learning app",
    "AI voice coach",
    "speaking reading listening writing practice",
    "language learning platform",
    "BYOK AI language tutor",
    "script and phonics learning",
    "interactive word games",
    "IELTS and PTE mock test prep",
    "Nepali Japanese Korean Spanish Arabic learning",
    "C.T. Tech Nepal",
  ],
  authors: [{ name: "Manish Rijal", url: "https://github.com/mausamrijall" }],
  creator: "Manish Rijal",
  publisher: "C.T. Tech Nepal",
  category: "education",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: LOGO_PATH, type: "image/jpeg" }],
    shortcut: [{ url: LOGO_PATH, type: "image/jpeg" }],
    apple: [{ url: LOGO_PATH, type: "image/jpeg" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Vak Vāṇī (Vakhvani)",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [
      {
        url: LOGO_PATH,
        width: 1024,
        height: 1024,
        alt: "Vak Vāṇī (Vakhvani) logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [LOGO_PATH],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Vak Vāṇī (Vakhvani)",
      alternateName: ["Vakhvani", "Vak Vani", "Vak Vāṇī"],
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web, iOS, Android",
      url: APP_URL,
      image: `${APP_URL}${LOGO_PATH}`,
      description: SEO_DESCRIPTION,
      featureList: [
        "AI Voice Coach for speaking, reading, listening, and writing",
        "Bring Your Own Key (BYOK) AI chat, tutoring, and AI Reviewer",
        "Script, alphabet, and phonics studio",
        "Interactive word and language games",
        "Structured multi-language courses and video grammar lessons",
        "IELTS & PTE mock exam preparation",
      ],
      offers: [
        {
          "@type": "Offer",
          name: "Free (BYOK & Native)",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Learner Credits (500 Pay-As-You-Go Credits)",
          price: "5.00",
          priceCurrency: "USD",
          availability: "https://schema.org/PreOrder",
        },
      ],
      creator: {
        "@type": "Organization",
        name: "C.T. Tech Nepal",
        url: "https://ctnepal.com.np",
      },
    },
    {
      "@type": "Organization",
      name: "C.T. Tech Nepal",
      url: "https://ctnepal.com.np",
      logo: `${APP_URL}${LOGO_PATH}`,
      email: "hello@vakhvani.com",
      telephone: "+9779761874119",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
      founder: {
        "@type": "Person",
        name: "Manish Rijal",
        sameAs: "https://github.com/mausamrijall",
      },
      sameAs: [
        "https://www.tiktok.com/@vakvani",
        "https://youtu.be/kEXAUrGX78E",
        "https://www.instagram.com/vak.vani",
        "https://github.com/mausamrijall",
      ],
    },
    {
      "@type": "WebSite",
      name: "Vak Vāṇī (Vakhvani)",
      url: APP_URL,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {/* Set the theme before first paint to avoid a flash.
            Defaults to dark; persists user choice in localStorage. */}
        <Script id="vv-theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem("vv-theme");if(t!=="dark"&&t!=="light")t="dark";document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`}
        </Script>
        {children}
      </body>
    </html>
  );
}
