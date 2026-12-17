import type { PhoneScreen } from "@/components/ui/PhoneFrame";

export interface PreviewScreenInfo {
  id: PhoneScreen;
  /** Bottom-tab category shown in the phone. */
  tab: string;
  /** Small kicker label on the phone header. */
  kicker: string;
  /** Headline inside the phone. */
  title: string;
  /** Marketing headline shown in the section list. */
  headline: string;
  /** One-liner detail. */
  detail: string;
  /** Feature bullets. */
  features: string[];
}

export const previewScreens: PreviewScreenInfo[] = [
  {
    id: "homeMomentum",
    tab: "Home",
    kicker: "VĀK VĀṆĪ",
    title: "Good afternoon, Learner.",
    headline: "Daily momentum keeps streaks alive",
    detail: "A focused 15-minute goal, live progress, and a clean overview of your score and streak.",
    features: [
      "TODAY'S MOMENTUM 0 of 15 min with live progress",
      "Total score + current streak at a glance",
      "Quick-pick practice cards (Casual chat, Everyday words)",
    ],
  },
  {
    id: "aiCoach",
    tab: "Practice",
    kicker: "AI-COACH",
    title: "AI Coach",
    headline: "Live AI voice coach",
    detail: "Chat with a coach who replies in text and reads answers back — every conversation is saved.",
    features: [
      "LIVE SCORE and credit balance visible up top",
      "Mode chips: Discover · AI Coach · Vocabulary",
      "AI-ready card with typing indicator and history",
    ],
  },
  {
    id: "speakingStudio",
    tab: "Practice",
    kicker: "SPEAKING",
    title: "Speaking",
    headline: "Guided speaking studio",
    detail: "Read aloud, record your voice, and build confidence one phrase at a time.",
    features: [
      "Reading / Speaking / Listening mode chips",
      "Record & review with syllable-level feedback",
      "One-tap Start Speaking action",
    ],
  },
  {
    id: "grammarPath",
    tab: "Practice",
    kicker: "GRAMMAR",
    title: "Grammar",
    headline: "Build clearer sentences step by step",
    detail: "Master sentence structure and essential language rules with structured levels.",
    features: [
      "3 levels · 24 questions · 9 skills",
      "English Grammar Path gradient module card",
      "Level 1: Grammar Foundations — 8 checkpoints",
    ],
  },
  {
    id: "vocabularyDeck",
    tab: "Practice",
    kicker: "VOCABULARY",
    title: "Script & Word Bank",
    headline: "Script mastery with a rich word bank",
    detail: "Focused word cards with native script, romanization, and audio.",
    features: [
      "Devanagari featured word with Listen + Saved actions",
      "42 / 60 mastered progress chip",
      "Cards: नमस्ते · सुभ प्रभात · कृपया",
    ],
  },
  {
    id: "wordGames",
    tab: "Game",
    kicker: "LEVEL 1",
    title: "First Steps",
    headline: "Learn by playing word games",
    detail: "Find hidden words in a colorful letter grid — score and progress tracked live.",
    features: [
      "8×8 letter grid with themed tiles",
      "Score + Found counters (0/3)",
      "Shuffle and Regenerate controls",
    ],
  },
  {
    id: "voiceTranslate",
    tab: "Translate",
    kicker: "TRANSLATE",
    title: "Any language, instantly.",
    headline: "Instant voice translation",
    detail: "Speak in English — hear it in Spanish (or any pair).",
    features: [
      "Text / Voice mode toggle",
      "English ⇄ Spanish with swap control",
      "Tap-to-speak mic with visual feedback",
    ],
  },
  {
    id: "discoverGroups",
    tab: "Home",
    kicker: "DISCOVER",
    title: "Discover",
    headline: "Meet people and join chat circles",
    detail: "Find partners, groups, and requests — conversation-based learning.",
    features: [
      "Discover · Friends · Groups · Requests · Inbox",
      "Badges for pending invites (4 / 3)",
      "Recent conversations with quick re-entry",
    ],
  },
  {
    id: "liveCourses",
    tab: "Home",
    kicker: "COURSES",
    title: "Courses & Live Classes",
    headline: "Live instructor courses synced to your app",
    detail: "Small-cohort teachers matched to your app chapters.",
    features: [
      "NEXT LIVE COHORT — Nepali Conversation & Devanagari Foundations",
      "Tue & Thu · 7:00 PM NPT · Live Instructor",
      "Track cards: Japanese Hiragana & N5, IELTS Spoken Lab",
    ],
  },
  {
    id: "examsMock",
    tab: "Practice",
    kicker: "IELTS GENERAL TRAINING",
    title: "Reading",
    headline: "Exam-ready mock tests",
    detail: "Practice IELTS/PTE-style questions with instant marking.",
    features: [
      "0/14 answered counter, question 1 of 14",
      "Multiple-choice options with correct/incorrect states",
      "Reading · Writing · Speaking section switch",
    ],
  },
  {
    id: "byokSettings",
    tab: "Profile",
    kicker: "SETTINGS",
    title: "Make the app fit you.",
    headline: "ByOK — bring your own key",
    detail: "Connect OpenAI, Anthropic, Gemini, or OpenRouter keys directly for private unlimited usage.",
    features: [
      "Learner Profile with email",
      "AI Provider connect (BYOK)",
      "Learning path language + level pickers",
    ],
  },
];
