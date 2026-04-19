export type Level = "beginner" | "intermediate" | "advanced" | "pro";

export type Section = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type Setting = {
  device: "FLX4" | "Rekordbox" | "Both";
  name: string;
  where: string;
  recommended: string;
  why: string;
};

export type Drill = {
  id: string;
  title: string;
  goal: string;
  steps: string[];
  passCriteria: string;
  minutes: number;
  level: Level;
  relatedTopics: string[];
};

export type Topic = {
  slug: string;
  title: string;
  category: string;
  level: Level;
  order: number;
  summary: string;
  sections: Section[];
  keyConcepts: string[];
  settings?: Setting[];
  cheatsheet?: string[];
  commonMistakes?: string[];
  videoQueries: string[];
  videoMustMatch?: string[];
  videoBoost?: string[];
  articleQueries?: string[];
  drillIds?: string[];
};

export type Article = {
  title: string;
  url: string;
  source: string;
  publishedAt?: string;
  snippet?: string;
  author?: string;
};

export type Category = {
  id: string;
  title: string;
  blurb: string;
  order: number;
};

export type Video = {
  title: string;
  url: string;
  videoId: string;
  thumbnail: string;
  channel?: string;
  publishedAt?: string;
  description?: string;
};
