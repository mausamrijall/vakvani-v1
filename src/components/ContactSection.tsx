"use client";

import { useEffect, useState, type FormEvent } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { handleFirestoreError, OperationType } from "@/lib/firestoreErrors";
import {
  CONTACT_LIMITS,
  contactSubmissionSchema,
  contactTypeOptions,
  type ContactSubmissionInput,
  type ContactType,
} from "@/lib/contactSchema";

type FieldErrors = Partial<Record<keyof ContactSubmissionInput, string>>;

interface SubmitFeedback {
  kind: "success" | "error";
  message: string;
}

interface ContactPresetDetail {
  contactType?: ContactType;
  subject?: string;
  message?: string;
}

async function saveContactSubmission(data: ContactSubmissionInput): Promise<void> {
  try {
    await addDoc(collection(db, "contact_submissions"), {
      contactType: data.contactType,
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, "contact_submissions");
  }
}

export default function ContactSection() {
  const [contactType, setContactType] = useState<ContactType>("STUDENT");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmitFeedback | null>(null);

  useEffect(() => {
    const onPreset = (event: Event) => {
      const detail = (event as CustomEvent<ContactPresetDetail>).detail;
      if (!detail) return;
      if (detail.contactType) setContactType(detail.contactType);
      if (detail.subject) setSubject(detail.subject);
      if (detail.message) setMessage(detail.message);
      setFeedback(null);
      setFieldErrors({});
    };

    window.addEventListener("vv-contact-preset", onPreset);
    return () => window.removeEventListener("vv-contact-preset", onPreset);
  }, []);

  const clearFieldError = (field: keyof ContactSubmissionInput) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setFeedback(null);

    const parsed = contactSubmissionSchema.safeParse({
      contactType,
      name,
      email,
      subject,
      message,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactSubmissionInput | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setFeedback({
        kind: "error",
        message: "Please review the highlighted fields before sending.",
      });
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      await saveContactSubmission(parsed.data);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setFeedback({
        kind: "success",
        message:
          "Message sent! Thank you for contacting Vak Vāṇī — our team will reply to your email shortly.",
      });
    } catch {
      setFeedback({
        kind: "error",
        message:
          "Unable to submit your message right now. Please check your connection and try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="vv-contact-section section-padding fix pt-0"
      aria-labelledby="vv-contact-heading"
    >
      <div className="container">
        <div className="vv-contact-shell">
          {/* Left column: Context & Inquiry Categories */}
          <div className="vv-contact-info wow fadeInUp" data-wow-delay=".15s">
            <div className="vv-company__eyebrow">
              <i className="fa-solid fa-envelope" aria-hidden="true" />
              <span>Contact Us</span>
            </div>

            <h2 id="vv-contact-heading" className="vv-contact__title">
              Questions, cohorts, or partnerships? Let’s talk.
            </h2>

            <p className="vv-contact__summary">
              Whether you are preparing for exams, practicing a new script daily,
              or onboarding learners at a language organization, send us a note
              and we will route it directly to our team.
            </p>

            <div className="vv-contact-highlights">
              {contactTypeOptions.map((option) => (
                <div key={option.id} className="vv-contact-highlight">
                  <div className="vv-contact-highlight__icon" aria-hidden="true">
                    <i className={option.icon} />
                  </div>
                  <div className="vv-contact-highlight__copy">
                    <strong>{option.label}</strong>
                    <span>{option.hint}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="vv-contact-direct">
              <span className="vv-contact-direct__label">Direct Email</span>
              <a href="mailto:hello@vakhvani.com" className="vv-contact-direct__link">
                hello@vakhvani.com
              </a>
            </div>
          </div>

          {/* Right column: Contact Form Card */}
          <div className="vv-contact-card wow fadeInUp" data-wow-delay=".25s">
            <form onSubmit={handleSubmit} noValidate className="vv-contact-form">
              {/* 1. Who is contacting us */}
              <div className="vv-contact-field">
                <span id="vv-contact-type-label" className="vv-contact-label">
                  Who is contacting us <span aria-hidden="true">*</span>
                </span>
                <div
                  role="radiogroup"
                  aria-labelledby="vv-contact-type-label"
                  className="vv-contact-pills"
                >
                  {contactTypeOptions.map((option) => {
                    const checked = contactType === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={checked}
                        className={`vv-contact-pill ${checked ? "is-selected" : ""}`}
                        onClick={() => {
                          setContactType(option.id);
                          clearFieldError("contactType");
                        }}
                      >
                        <i className={option.icon} aria-hidden="true" />
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
                {fieldErrors.contactType && (
                  <p className="vv-contact-error" role="alert">
                    {fieldErrors.contactType}
                  </p>
                )}
              </div>

              {/* 2 & 3. Full Name + Email Address */}
              <div className="vv-contact-row">
                <div className="vv-contact-field">
                  <label htmlFor="vv-contact-name" className="vv-contact-label">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <div className="vv-contact-input-wrap">
                    <i className="fa-solid fa-user vv-contact-input-icon" aria-hidden="true" />
                    <input
                      id="vv-contact-name"
                      name="name"
                      type="text"
                      required
                      maxLength={CONTACT_LIMITS.nameMax}
                      autoComplete="name"
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        clearFieldError("name");
                      }}
                      aria-invalid={Boolean(fieldErrors.name)}
                      className={`vv-contact-input ${fieldErrors.name ? "has-error" : ""}`}
                    />
                  </div>
                  {fieldErrors.name && (
                    <p className="vv-contact-error" role="alert">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div className="vv-contact-field">
                  <label htmlFor="vv-contact-email" className="vv-contact-label">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <div className="vv-contact-input-wrap">
                    <i className="fa-solid fa-envelope vv-contact-input-icon" aria-hidden="true" />
                    <input
                      id="vv-contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={CONTACT_LIMITS.emailMax}
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError("email");
                      }}
                      aria-invalid={Boolean(fieldErrors.email)}
                      className={`vv-contact-input ${fieldErrors.email ? "has-error" : ""}`}
                    />
                  </div>
                  {fieldErrors.email && (
                    <p className="vv-contact-error" role="alert">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* 4. Subject */}
              <div className="vv-contact-field">
                <label htmlFor="vv-contact-subject" className="vv-contact-label">
                  Subject <span aria-hidden="true">*</span>
                </label>
                <div className="vv-contact-input-wrap">
                  <i className="fa-solid fa-tag vv-contact-input-icon" aria-hidden="true" />
                  <input
                    id="vv-contact-subject"
                    name="subject"
                    type="text"
                    required
                    maxLength={CONTACT_LIMITS.subjectMax}
                    placeholder="Course inquiry, partnership, or feedback"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      clearFieldError("subject");
                    }}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    className={`vv-contact-input ${fieldErrors.subject ? "has-error" : ""}`}
                  />
                </div>
                {fieldErrors.subject && (
                  <p className="vv-contact-error" role="alert">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              {/* 5. Message / Description */}
              <div className="vv-contact-field">
                <div className="vv-contact-label-row">
                  <label htmlFor="vv-contact-message" className="vv-contact-label">
                    Message / Description <span aria-hidden="true">*</span>
                  </label>
                  <span className="vv-contact-counter">
                    {message.length}/{CONTACT_LIMITS.messageMax}
                  </span>
                </div>
                <textarea
                  id="vv-contact-message"
                  name="message"
                  rows={5}
                  required
                  maxLength={CONTACT_LIMITS.messageMax}
                  placeholder="Tell us about your learning goals, timeline, or organization needs..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    clearFieldError("message");
                  }}
                  aria-invalid={Boolean(fieldErrors.message)}
                  className={`vv-contact-textarea ${fieldErrors.message ? "has-error" : ""}`}
                />
                {fieldErrors.message && (
                  <p className="vv-contact-error" role="alert">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Feedback Banner */}
              {feedback && (
                <div
                  role={feedback.kind === "success" ? "status" : "alert"}
                  className={`vv-contact-banner ${
                    feedback.kind === "success" ? "is-success" : "is-error"
                  }`}
                >
                  <i
                    className={
                      feedback.kind === "success"
                        ? "fa-solid fa-circle-check"
                        : "fa-solid fa-circle-exclamation"
                    }
                    aria-hidden="true"
                  />
                  <span>{feedback.message}</span>
                </div>
              )}

              {/* Submit Button */}
              <div className="vv-contact-actions">
                <button
                  type="submit"
                  disabled={submitting}
                  className="vv-contact-submit"
                >
                  {submitting ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin" aria-hidden="true" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <i className="fa-solid fa-paper-plane" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
