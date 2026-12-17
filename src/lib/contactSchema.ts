import { z } from "zod";

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 120,
  emailMin: 5,
  emailMax: 180,
  subjectMin: 2,
  subjectMax: 160,
  messageMin: 10,
  messageMax: 3000,
} as const;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const CONTACT_TYPE_VALUES = [
  "STUDENT",
  "CASUAL_LEARNER",
  "LANGUAGE_AGENCY",
] as const;

export type ContactType = (typeof CONTACT_TYPE_VALUES)[number];

export interface ContactTypeOption {
  id: ContactType;
  label: string;
  hint: string;
  icon: string;
}

export const contactTypeOptions: ContactTypeOption[] = [
  {
    id: "STUDENT",
    label: "Student",
    hint: "Course tracks, IELTS/PTE prep & academic study",
    icon: "fa-solid fa-graduation-cap",
  },
  {
    id: "CASUAL_LEARNER",
    label: "Casual Learner",
    hint: "Daily voice practice, travel phrases & scripts",
    icon: "fa-solid fa-compass",
  },
  {
    id: "LANGUAGE_AGENCY",
    label: "Language Agency / Organization",
    hint: "Cohorts, team seats & institutional partnerships",
    icon: "fa-solid fa-building",
  },
];

export const contactSubmissionSchema = z.object({
  contactType: z.enum(CONTACT_TYPE_VALUES, {
    message: "Please select who is contacting us.",
  }),
  name: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.nameMin, `Full name must be at least ${CONTACT_LIMITS.nameMin} characters.`)
    .max(CONTACT_LIMITS.nameMax, `Full name must be at most ${CONTACT_LIMITS.nameMax} characters.`),
  email: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.emailMin, "Please enter a valid email address.")
    .max(CONTACT_LIMITS.emailMax, `Email must be at most ${CONTACT_LIMITS.emailMax} characters.`)
    .regex(EMAIL_REGEX, "Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.subjectMin, `Subject must be at least ${CONTACT_LIMITS.subjectMin} characters.`)
    .max(CONTACT_LIMITS.subjectMax, `Subject must be at most ${CONTACT_LIMITS.subjectMax} characters.`),
  message: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.messageMin, `Message must be at least ${CONTACT_LIMITS.messageMin} characters.`)
    .max(CONTACT_LIMITS.messageMax, `Message must be at most ${CONTACT_LIMITS.messageMax} characters.`),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;
