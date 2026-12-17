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

export const metadata: Metadata = {
  title: "Vak Vāṇī — AI Voice Coach & Multi-Language Learning",
  description:
    "Speak Nepali, Japanese, Spanish, Korean, Arabic, French, Hindi & English naturally with Vak Vāṇī's live AI voice coach, script studio, courses, and BYOK.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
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
