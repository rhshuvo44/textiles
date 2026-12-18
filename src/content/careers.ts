import img1 from "@/assets/image/1.jpg";
import type { Culture, Job } from "@/types";

export const culture: Culture[] = [
  {
    image: img1,
    quote: "Working here has helped me grow professionally and personally.",
    name: "Fatima",
    title: "Production Supervisor",
  },
  {
    image: img1,
    quote: "The team culture here is truly supportive and empowering.",
    name: "Rahul",
    title: "Quality Analyst",
  },
  {
    image: img1,
    quote: "I've never felt more valued as a team member.",
    name: "Anika",
    title: "Design Lead",
  },
];

export const jobs: Job[] = [
  {
    title: "Senior Designer",
    department: "Design Department",
    location: "Factory",
    deadline: "May 15, 2025",
  },
  {
    title: "Junior Designer",
    department: "Design Department",
    location: "Head Office",
    deadline: "May 20, 2025",
  },
  {
    title: "3D Designer",
    department: "Design Department",
    location: "Factory",
    deadline: "May 25, 2025",
  },
];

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
