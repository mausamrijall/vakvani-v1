import type { Metadata } from "next";
import Link from "next/link";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { COMPANY_CONFIG } from "@/components/CompanyLeadership";

export const metadata: Metadata = {
  title: "Privacy Policy — Vak Vāṇī (Vakhvani)",
  description:
    "How Vak Vāṇī (Vakhvani) and C.T. Tech Nepal handle BYOK credentials, email-linked credit balances, and contact inquiries.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy — Vak Vāṇī (Vakhvani)",
    description:
      "How Vak Vāṇī (Vakhvani) and C.T. Tech Nepal handle BYOK credentials, email-linked credit balances, and contact inquiries.",
    url: "/privacy",
  },
};

const privacySections = [
  {
    title: "1. Who We Are",
    body: [
      `Vak Vāṇī ("Vakhvani") is operated by ${COMPANY_CONFIG.company.name} in ${COMPANY_CONFIG.company.location} (${COMPANY_CONFIG.company.websiteDisplay}). You can reach our privacy and support inbox anytime at ${COMPANY_CONFIG.product.email}.`,
    ],
  },
  {
    title: "2. Information You Submit",
    body: [
      "When you submit our Contact Us, early-access, or agency partnership form, we collect your selected inquiry role (Student, Casual Learner, or Language Agency / Organization), full name, email address, subject, and message solely to respond to your request and coordinate early access or cohorts.",
    ],
  },
  {
    title: "3. BYOK Keys & Credit Balances",
    body: [
      "In BYOK mode, your own API keys are used directly for your configured AI requests and do not consume Vak Vāṇī platform credits. For prepaid Learner Credits, credit balances are associated with your email address so unused credits persist across sessions and devices without recurring subscriptions.",
    ],
  },
  {
    title: "4. Theme Preferences & Storage",
    body: [
      "We store minimal local browser preferences (such as your dark/light theme selection under vv-theme) so the interface remembers your preferred appearance without invasive tracking.",
    ],
  },
  {
    title: "5. Data Requests & Contact",
    body: [
      `To request updates or deletion of any inquiry submitted through Vak Vāṇī, email ${COMPANY_CONFIG.product.email} or call 9761874119.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <BackToTop />
      <Header />
      <main className="vv-legal-page">
        <section className="vv-legal-section">
          <div className="container">
            <div className="vv-legal-shell">
              <div className="vv-legal-top">
                <Link href="/" className="vv-legal-back">
                  <i className="fa-solid fa-arrow-left" aria-hidden="true" />
                  <span>Back to Home</span>
                </Link>
                <span className="vv-legal-pill">
                  <i className="fa-solid fa-shield-check" aria-hidden="true" />
                  <span>Privacy &amp; Data Handling</span>
                </span>
              </div>

              <header className="vv-legal-header">
                <h1 className="vv-legal-title">Privacy Policy</h1>
                <p className="vv-legal-meta">
                  Operated by {COMPANY_CONFIG.company.name} ·{" "}
                  {COMPANY_CONFIG.company.location}
                </p>
              </header>

              <div className="vv-legal-card">
                {privacySections.map((sec) => (
                  <article key={sec.title} className="vv-legal-block">
                    <h2>{sec.title}</h2>
                    {sec.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </article>
                ))}

                <div className="vv-legal-actions">
                  <Link href="/#contact" className="vv-pricing-cta is-primary">
                    <span>Contact Team</span>
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                  <Link href="/terms" className="vv-pricing-cta is-secondary">
                    <span>Terms &amp; Conditions</span>
                    <i className="fa-solid fa-file-contract" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
