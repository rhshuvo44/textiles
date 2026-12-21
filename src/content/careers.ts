import type { Culture, Job } from "@/types";

/**
 * Only verified team stories belong here. The previous sample testimonials
 * used fabricated names and were removed.
 */
export const culture: Culture[] = [];

/**
 * Only current vacancies belong here. The UI shows an empty state with a
 * contact CTA while this list is empty.
 */
export const jobs: Job[] = [];

export const whyWorkUs = [
  { icon: "🌍", title: "Work Environment" },
  { icon: "📈", title: "Career Growth" },
  { icon: "📚", title: "Learning & Development" },
  { icon: "🎁", title: "Employee Benefits" },
  { icon: "🌱", title: "Sustainability Efforts" },
];

export const howWeHire = [
  "Submit Application 📩",
  "HR Review 📋",
  "Interview Rounds 🎤",
  "Job Offer 💼",
  "Onboarding 🏆",
];
