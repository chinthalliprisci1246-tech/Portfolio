// ── Meta ──────────────────────────────────────────────────────────────────────
export interface Meta {
  name: string;
  role: string;
  tagline: string;
  email: string;
  location: string;
  availableForWork: boolean;
}

// ── Social Link ────────────────────────────────────────────────────────────────
export interface SocialLink {
  label: string;
  href: string;
}

// ── Project ────────────────────────────────────────────────────────────────────
export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  href: string;       // GitHub / source
  live: string;       // live demo URL — empty string if none
  featured: boolean;
}

// ── Skill Group ────────────────────────────────────────────────────────────────
export interface SkillGroup {
  category: string;
  items: string[];
}

// ── About ──────────────────────────────────────────────────────────────────────
export interface About {
  bio: string[];          // array of paragraphs
  highlights: string[];   // bullet-point facts
}