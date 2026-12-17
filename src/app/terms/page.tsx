import type { Metadata } from "next";
import Link from "next/link";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { COMPANY_CONFIG } from "@/components/CompanyLeadership";

export const metadata: Metadata = {
  title: "Terms & Conditions — Vak Vāṇī (Vakhvani)",
  description:
    "Terms and Conditions governing Vak Vāṇī (Vakhvani), Free BYOK & Native access, prepaid Learner Credits, and C.T. Tech Nepal services.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms & Conditions — Vak Vāṇī (Vakhvani)",
    description:
      "Terms and Conditions governing Vak Vāṇī (Vakhvani), Free BYOK & Native access, prepaid Learner Credits, and C.T. Tech Nepal services.",
    url: "/terms",
  },
};

const termsSections = [
  {
    title: "1. Operator & Platform Scope",
    body: [
      `Vak Vāṇī ("Vakhvani") is built and operated by ${COMPANY_CONFIG.company.name}, based in ${COMPANY_CONFIG.company.location} (${COMPANY_CONFIG.company.websiteDisplay}). These Terms & Conditions govern your access to the Vak Vāṇī website, early-access forms, and upcoming web and mobile learning tools.`,
    ],
  },
  {
    title: "2. Free Plan (BYOK & Native Mode)",
    body: [
      "The Free plan ($0) allows learners to practice scripts, alphabets, phonics, starter tests, native device speech synthesis/recognition, and Bring-Your-Own-Key (BYOK) AI chat, tutoring, and BYOK AI Reviewer checks at 0 platform credits.",
      "When using BYOK, requests execute using the third-party AI provider credentials you supply and are governed by that provider's pricing and usage policies. Hosted AI voice-to-text (STT) and hosted AI text-to-speech (TTS) are not included on Free.",
    ],
  },
  {
    title: "3. Prepaid Learner Credits (Pay-As-You-Go)",
    body: [
      "Prepaid Learner Credits launch with billing starting at $5 for 500 credits, with no recurring monthly subscription. Credits are tied to your email address, remain valid without expiration, and are shared transparently across hosted AI STT, hosted AI TTS, hosted AI Reviewer checks, and hosted interactive word/language games.",
      "When your balance falls under 100 remaining credits, the platform prompts you to switch AI chat and reviews to BYOK (or top up) so remaining credits remain available for backend voice features.",
    ],
  },
  {
    title: "4. Language Agencies & Consultancy",
    body: [
      "Custom deployments, multi-student cohorts, institution curricula, and volume pricing for language agencies or consultancies are scoped and agreed in writing directly with C.T. Tech Nepal.",
    ],
  },
  {
    title: "5. Acceptable Use & Intellectual Property",
    body: [
      "You agree to use Vak Vāṇī lawfully and refrain from automated abuse, scraping, unauthorized redistribution, or attempting to bypass credit accounting or security controls. Platform UI, branding, and custom learning modules remain the intellectual property of C.T. Tech Nepal.",
    ],
  },
  {
    title: "6. Contact & Support",
    body: [
      `For questions about these Terms & Conditions, early-access reservations, or agency partnerships, contact ${COMPANY_CONFIG.product.email} or call 9761874119.`,
    ],
  },
];

export default function TermsPage() {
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
                  <i className="fa-solid fa-file-contract" aria-hidden="true" />
                  <span>Legal &amp; Platform Terms</span>
                </span>
              </div>

              <header className="vv-legal-header">
                <h1 className="vv-legal-title">Terms &amp; Conditions</h1>
                <p className="vv-legal-meta">
                  Operated by {COMPANY_CONFIG.company.name} ·{" "}
                  {COMPANY_CONFIG.company.location} · Effective for Early Access &amp;
                  Public Launch
                </p>
              </header>

              <div className="vv-legal-card">
                {termsSections.map((sec) => (
                  <article key={sec.title} className="vv-legal-block">
                    <h2>{sec.title}</h2>
                    {sec.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </article>
                ))}

                <div className="vv-legal-actions">
                  <Link href="/#contact" className="vv-pricing-cta is-primary">
                    <span>Contact Support</span>
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                  <Link href="/privacy" className="vv-pricing-cta is-secondary">
                    <span>Read Privacy Policy</span>
                    <i className="fa-solid fa-shield-check" aria-hidden="true" />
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
