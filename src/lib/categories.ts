import type { Category } from "./types";

export const categories: Category[] = [
  {
    id: "gear",
    title: "Gear & Setup",
    blurb: "Know the FLX4 and rekordbox cold — every knob, every menu.",
    order: 1,
  },
  {
    id: "library",
    title: "Library & Prep",
    blurb: "Tag, key, beatgrid, hot-cue — the work that makes performing easy.",
    order: 2,
  },
  {
    id: "fundamentals",
    title: "Fundamentals",
    blurb: "Beatmatching, phrasing, key, gain — the bedrock of every mix.",
    order: 3,
  },
  {
    id: "transitions",
    title: "Transitions & Mixing",
    blurb: "Long blends, EQ swaps, cuts, echoes, filter sweeps, spinbacks.",
    order: 4,
  },
  {
    id: "open-format",
    title: "Open Format Craft",
    blurb: "Genre-jumping, tempo bridges, doubles, wedding/club programming.",
    order: 5,
  },
  {
    id: "advanced",
    title: "Advanced & Pro",
    blurb: "Stems mixing, scratch primer, hot-cue juggling, looping tricks.",
    order: 6,
  },
];
