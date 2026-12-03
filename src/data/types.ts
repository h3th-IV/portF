/**
 * Shared content types. Every section of the site renders from the typed
 * arrays in src/data/*. Edit those files; the components stay untouched.
 */

export type LinkItem = {
  label: string;
  href: string;
};

export type Pillar = {
  id: string;
  title: string;
  blurb: string;
  tags: string[];
};

export type Profile = {
  name: string;
  shortName: string;
  aliases: string[];
  handle: string;
  role: string;
  location: string;
  email: string;
  siteUrl: string;
  /** Path under /public, or an absolute URL (e.g. a Google Drive link). */
  cvUrl: string;
  avatar: string;
  /** Short line shown on the hero status card. */
  status: string;
  github: string;
  linkedin: string;
  headline: string;
  intro: string[];
  pillars: Pillar[];
};

export type Highlight = {
  text: string;
  /** Short, scannable number pulled out as a chip, e.g. "−35% latency". */
  metric?: string;
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  /** One line of context about the company or engagement. */
  context?: string;
  /** "YYYY-MM" format. */
  start?: string;
  /** "YYYY-MM", or null for current roles. */
  end?: string | null;
  /** Free-form period label used when start/end aren't appropriate. */
  periodLabel?: string;
  location?: string;
  summary: string;
  highlights: Highlight[];
  stack: string[];
  /** Public demos or product sites — useful when most of your work is backend-only. */
  links?: LinkItem[];
};

export type Education = {
  degree: string;
  school: string;
  location: string;
  start: string;
  end: string;
  note?: string;
};

export type ProjectKind = "case-study" | "project" | "lab" | "writeup";

export type ProjectStatus = "shipped" | "ongoing" | "notes-pending" | "private";

export type Project = {
  slug: string;
  title: string;
  kind: ProjectKind;
  status: ProjectStatus;
  /** Where it came from: an employer, "personal", "home lab", etc. */
  origin: string;
  summary: string;
  stack: string[];
  links?: LinkItem[];
  /** Path under /public for a card or case-study hero preview. */
  preview?: string;
  previewAlt?: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  note?: string;
  groups: { label: string; items: string[] }[];
};
