/**
 * Content for the Vak Vāṇī landing page (rebranded from the
 * Niotech template). Brand/product copy follows the vakvani2
 * reference repo.
 */

export const BRAND = "Vak Vāṇī";
export const BRAND_TAGLINE = "AI Voice Coach & Multi-Language Learning";

/* ---------- Header / Home megamenu ---------- */
export interface HomeDemo {
  img: string;
  title: string;
  multi: string;
  one: string;
}

export const homeDemo: HomeDemo[] = [
  {
    img: "/assets/images/header/home-1.png",
    title: "Home 01",
    multi: "/",
    one: "#",
  },
  {
    img: "/assets/images/header/home-2.png",
    title: "Home 02",
    multi: "#",
    one: "#",
  },
  {
    img: "/assets/images/header/home-3.png",
    title: "Home 03",
    multi: "#",
    one: "#",
  },
];

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Screens", href: "#screens" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonial", href: "#testimonial" },
  { label: "Blog", href: "#blog" },
];

/* ---------- About ---------- */
export interface AboutFeature {
  title: string;
  desc: string;
}

export const aboutFeatures: AboutFeature[] = [
  { title: "Live AI Voice Coach :", desc: " Speak freely, get pronunciation feedback" },
  { title: "Script Mastery :", desc: " Devanagari, Hiragana & more" },
  { title: "BYOK Freedom :", desc: " Bring your own AI key or use credits" },
  { title: "Exam Prep :", desc: " IELTS & PTE mocks built in" },
];

/* ---------- Feature boxes ---------- */
export interface FeatureBox {
  icon: string;
  title: string;
  text: string;
  style?: string;
}

export const featureBoxes: FeatureBox[] = [
  {
    icon: "/assets/images/icon/01.svg",
    title: "Voice-first lessons",
    text: "Learn by speaking out loud, not memorizing lists.",
  },
  {
    icon: "/assets/images/icon/02.svg",
    title: "Real-time feedback",
    text: "Pronunciation scoring and corrections on every phrase.",
  },
  {
    icon: "/assets/images/icon/03.svg",
    title: "Gamified practice",
    text: "Streaks, word games, and daily momentum goals.",
  },
];

export const featureProvide: FeatureBox[] = [
  {
    icon: "/assets/images/icon/04.svg",
    title: "Live AI Voice Coach",
    text: "Chat with an AI coach that listens, replies in text, and reads answers back aloud.",
    style: "style-2",
  },
  {
    icon: "/assets/images/icon/05.svg",
    title: "Script & Word Bank",
    text: "Master Devanagari and Hiragana with audio flashcards and curated word decks.",
  },
  {
    icon: "/assets/images/icon/06.svg",
    title: "Instant Voice Translation",
    text: "Speak in one language and hear it instantly in another — text or voice.",
    style: "style-2",
  },
];

/* ---------- Work process ---------- */
export interface WorkStep {
  number: string;
  title: string;
  text: string;
}

export const workSteps: WorkStep[] = [
  {
    number: "01",
    title: "Pick a language",
    text: "Choose from Nepali, Japanese, Spanish, Korean, Arabic, French, Hindi & English.",
  },
  {
    number: "02",
    title: "Practice daily",
    text: "15-minute voice drills with live syllable-level feedback and streaks.",
  },
  {
    number: "03",
    title: "Track momentum",
    text: "Scores, streaks, and progress across script, vocabulary, and speaking.",
  },
  {
    number: "04",
    title: "Take exams",
    text: "IELTS and PTE mock tests with instant marking and review.",
  },
];

/* ---------- Pricing ---------- */
export interface PricingFeature {
  text: string;
  tone: "green" | "gray";
}

export interface PricingPlan {
  name: string;
  monthly: string;
  yearly: string;
  description: string;
  features: PricingFeature[];
  buttonClass: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    name: "Basic Plan",
    monthly: "$14.99",
    yearly: "$34.99",
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority",
    features: [
      { text: "7 days free access", tone: "green" },
      { text: "Maximum of 5 collaborators", tone: "green" },
      { text: "Cloud backup 1GB", tone: "green" },
      { text: "Maximum 50 tasks per week", tone: "gray" },
      { text: "100+ HTML UI Elements", tone: "gray" },
      { text: "Updates for 1 Year", tone: "gray" },
    ],
    buttonClass: "style5",
  },
  {
    name: "Standard Plan",
    monthly: "$19.99",
    yearly: "$64.99",
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority",
    features: [
      { text: "7 days free access", tone: "green" },
      { text: "Maximum of 5 collaborators", tone: "green" },
      { text: "Cloud backup 1GB", tone: "green" },
      { text: "Maximum 50 tasks per week", tone: "green" },
      { text: "100+ HTML UI Elements", tone: "green" },
      { text: "Updates for 1 Year", tone: "green" },
    ],
    buttonClass: "style4",
  },
  {
    name: "Premium Plan",
    monthly: "$24.99",
    yearly: "$84.99",
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority",
    features: [
      { text: "7 days free access", tone: "green" },
      { text: "Maximum of 5 collaborators", tone: "green" },
      { text: "Cloud backup 1GB", tone: "green" },
      { text: "Maximum 50 tasks per week", tone: "green" },
      { text: "100+ HTML UI Elements", tone: "green" },
      { text: "Updates for 1 Year", tone: "green" },
    ],
    buttonClass: "style5",
  },
];

export const pricingPeriods = [
  { id: "monthly" as const, label: "Monthly" },
  { id: "yearly" as const, label: "Yearly" },
];

/* ---------- Counter ---------- */
export interface CounterStat {
  value: number;
  suffix: string;
  label: string;
  delay: string;
}

export const counterStats: CounterStat[] = [
  { value: 56, suffix: "+", label: "Customers visit app every month", delay: ".2s" },
  { value: 32, suffix: "+", label: "Total downloads of our app", delay: ".4s" },
  { value: 156, suffix: "k", label: "Total Members of App Users", delay: ".6s" },
  { value: 42, suffix: "+", label: "Satisfaction rate from our customers", delay: ".8s" },
];

/* ---------- What we do ---------- */
export const whatWeDoItems = [
  {
    title: "Voice AI that listens",
    text: "Speak naturally; the coach responds with corrections, model audio, and saved history.",
  },
  {
    title: "Courses & live cohorts",
    text: "Small-group instructor-led sessions synced to your in-app chapters and practice.",
  },
];

/* ---------- Vakhvani Features Showcase ---------- */
export type VakhvaniFeatureTabId = "beginner" | "video" | "voice" | "courses";

export interface VakhvaniFeatureTab {
  id: VakhvaniFeatureTabId;
  label: string;
}

export interface VakhvaniFeatureCard {
  icon: string;
  title: string;
  description: string;
}

export const vakhvaniFeatureTabs: VakhvaniFeatureTab[] = [
  { id: "beginner", label: "Beginner & Word Games" },
  { id: "video", label: "Video & Grammar" },
  { id: "voice", label: "AI Voice Coach" },
  { id: "courses", label: "Courses & Lessons" },
];

export const vakhvaniFeatureItems: Record<
  VakhvaniFeatureTabId,
  VakhvaniFeatureCard[]
> = {
  beginner: [
    {
      icon: "fa-solid fa-font",
      title: "Alphabet & Script Studio",
      description: "Learn Devanagari, Hiragana, Hangul & Arabic strokes step by step.",
    },
    {
      icon: "fa-solid fa-spell-check",
      title: "Vowels & Consonants",
      description: "Hear native audio for every vowel, consonant, and syllable blend.",
    },
    {
      icon: "fa-solid fa-border-all",
      title: "8×8 Word Blast",
      description: "Spot hidden vocabulary across an 8×8 letter grid with live scoring.",
    },
    {
      icon: "fa-solid fa-pen-nib",
      title: "Reading & Writing Drills",
      description: "Build script fluency with guided character recognition and prompts.",
    },
    {
      icon: "fa-solid fa-layer-group",
      title: "Script & Word Bank",
      description: "Review curated word cards with native script, romanization, and audio.",
    },
    {
      icon: "fa-solid fa-fire",
      title: "Daily Streak Momentum",
      description: "Stay consistent with 15-minute daily goals and shuffleable challenges.",
    },
  ],
  video: [
    {
      icon: "fa-solid fa-circle-play",
      title: "Video Phrase Lessons",
      description: "Watch short native clips explaining real conversations and cultural cues.",
    },
    {
      icon: "fa-solid fa-sitemap",
      title: "Grammar Checkpoints",
      description: "Progress through 3-level grammar paths from foundations to fluency.",
    },
    {
      icon: "fa-solid fa-puzzle-piece",
      title: "Sentence Structure",
      description: "Master particles, verb endings, and natural word order step by step.",
    },
    {
      icon: "fa-solid fa-volume-high",
      title: "Pronunciation Clarity",
      description: "Slow down native audio to hear syllable stress, pitch, and rhythm.",
    },
    {
      icon: "fa-solid fa-book-open",
      title: "Reading Comprehension",
      description: "Practice short passages with inline glosses and instant explanations.",
    },
    {
      icon: "fa-solid fa-check-double",
      title: "Grammar Rule Checks",
      description: "Test key grammar patterns with immediate feedback on every answer.",
    },
  ],
  voice: [
    {
      icon: "fa-solid fa-microphone",
      title: "Live Voice Conversations",
      description: "Speak naturally with an AI coach that replies in text and voice.",
    },
    {
      icon: "fa-solid fa-language",
      title: "Instant Voice Translation",
      description: "Speak in one language and hear natural translations in another.",
    },
    {
      icon: "fa-solid fa-wand-magic-sparkles",
      title: "Syllable-Level Feedback",
      description: "Get clear pronunciation scoring and corrections on every spoken phrase.",
    },
    {
      icon: "fa-solid fa-headset",
      title: "Guided Speaking Studio",
      description: "Record, replay, and compare your voice against native speaker audio.",
    },
    {
      icon: "fa-solid fa-comments",
      title: "Saved Chat History",
      description: "Revisit past roleplays, café dialogues, and travel coaching anytime.",
    },
    {
      icon: "fa-solid fa-key",
      title: "BYOK AI Freedom",
      description: "Connect OpenAI, Anthropic, Gemini, or OpenRouter keys for private use.",
    },
  ],
  courses: [
    {
      icon: "fa-solid fa-globe",
      title: "8 Language Tracks",
      description: "Learn Nepali, Japanese, Spanish, Korean, Arabic, French, Hindi & English.",
    },
    {
      icon: "fa-solid fa-chalkboard-user",
      title: "Live Instructor Cohorts",
      description: "Join small-group classes synced directly to your in-app chapters.",
    },
    {
      icon: "fa-solid fa-award",
      title: "IELTS & PTE Mock Exams",
      description: "Practice timed reading, writing, and speaking mocks with instant scoring.",
    },
    {
      icon: "fa-solid fa-sliders",
      title: "Adaptive Skill Levels",
      description: "Tailor lessons from beginner script foundations to exam-ready fluency.",
    },
    {
      icon: "fa-solid fa-chart-line",
      title: "Progress & Score Tracking",
      description: "Follow live score, streak, and mastered word metrics in one view.",
    },
    {
      icon: "fa-solid fa-bolt",
      title: "15-Minute Daily Flow",
      description: "Complete focused lessons built to fit comfortably into everyday routines.",
    },
  ],
};

/* ---------- Testimonial ---------- */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  logo: string;
  thumb: string;
}

const testimonialQuote =
  "It's a pleasure working with Bunker. They understood our new brand positioning guidelines and translated them beautifully and consistently into our on-going marketing comms. The team is responsive, quick and always willing help winning partnership.";

export const testimonials: Testimonial[] = [
  {
    quote: testimonialQuote,
    name: "Marvin McKinney",
    role: "Senior Director of Marketing",
    logo: "/assets/images/testimoial/logo.png",
    thumb: "/assets/images/testimoial/01.jpg",
  },
  {
    quote: testimonialQuote,
    name: "Marvin McKinney",
    role: "Senior Director of Marketing",
    logo: "/assets/images/testimoial/logo.png",
    thumb: "/assets/images/testimoial/01.jpg",
  },
  {
    quote: testimonialQuote,
    name: "Marvin McKinney",
    role: "Senior Director of Marketing",
    logo: "/assets/images/testimoial/logo.png",
    thumb: "/assets/images/testimoial/01.jpg",
  },
];

/* ---------- Blog ---------- */
export interface BlogPost {
  img: string;
  tag: string;
  title: string;
  date: string;
}

export const blogPosts: BlogPost[] = [
  {
    img: "/assets/images/blog/blogThumb1_1.jpg",
    tag: "Workplace",
    title: "Services that printing at you is important",
    date: "Sep 30, 2024",
  },
  {
    img: "/assets/images/blog/blogThumb1_2.jpg",
    tag: "Coding",
    title: "A checklist to improve your daily routine",
    date: "Sep 30, 2024",
  },
  {
    img: "/assets/images/blog/blogThumb1_1.jpg",
    tag: "Technology",
    title: "That will help you get 1% better every day",
    date: "Sep 30, 2024",
  },
];

/* ---------- Footer ---------- */
export const footerPages = [
  { label: "Home", href: "/" },
  { label: "Features", href: "#features" },
  { label: "Screens", href: "#screens" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonial", href: "#testimonial" },
  { label: "Blog", href: "#blog" },
];

export const footerUtilityPages = [
  { label: "Courses", href: "#screens" },
  { label: "Exams", href: "#screens" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#" },
  { label: "Privacy", href: "#" },
  { label: "Support", href: "#" },
];
