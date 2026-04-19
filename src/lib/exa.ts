import type { Article, Video } from "./types";

type ExaResult = {
  title?: string;
  url: string;
  author?: string;
  publishedDate?: string;
  text?: string;
  image?: string;
  score?: number;
};

type ExaResponse = {
  results: ExaResult[];
};

function extractVideoId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com")) {
      const v = u.searchParams.get("v");
      if (v) return v;
      const parts = u.pathname.split("/");
      const shortsIdx = parts.indexOf("shorts");
      if (shortsIdx >= 0 && parts[shortsIdx + 1]) return parts[shortsIdx + 1];
      const embedIdx = parts.indexOf("embed");
      if (embedIdx >= 0 && parts[embedIdx + 1]) return parts[embedIdx + 1];
    }
    if (u.hostname === "youtu.be") {
      return u.pathname.slice(1);
    }
  } catch {
    return null;
  }
  return null;
}

async function exaSearch(body: Record<string, unknown>): Promise<ExaResponse> {
  const apiKey = process.env.EXA_API_KEY;
  if (!apiKey) throw new Error("EXA_API_KEY not set");
  const res = await fetch("https://api.exa.ai/search", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify(body),
    next: { revalidate: 60 * 60 * 24 * 7 },
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Exa search failed: ${res.status} ${err}`);
  }
  return (await res.json()) as ExaResponse;
}

export async function searchYouTubeRaw(query: string, numResults = 10): Promise<Video[]> {
  const data = await exaSearch({
    query,
    numResults,
    type: "auto",
    includeDomains: ["youtube.com", "youtu.be"],
    contents: { text: { maxCharacters: 800 } },
  });

  const seen = new Set<string>();
  const videos: Video[] = [];
  for (const r of data.results ?? []) {
    const id = extractVideoId(r.url);
    if (!id || seen.has(id)) continue;
    seen.add(id);
    videos.push({
      title: r.title ?? "Untitled",
      url: r.url,
      videoId: id,
      thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      channel: r.author,
      publishedAt: r.publishedDate,
      description: r.text?.slice(0, 400),
    });
  }
  return videos;
}

function scoreVideo(
  v: Video,
  mustMatch: string[] | undefined,
  boost: string[] | undefined,
): { keep: boolean; score: number } {
  const hay = `${v.title} ${v.description ?? ""} ${v.channel ?? ""}`.toLowerCase();
  let must = true;
  if (mustMatch && mustMatch.length > 0) {
    must = mustMatch.some((t) => hay.includes(t.toLowerCase()));
  }
  let score = 0;
  if (mustMatch) {
    for (const t of mustMatch) if (hay.includes(t.toLowerCase())) score += 4;
  }
  if (boost) {
    for (const t of boost) if (hay.includes(t.toLowerCase())) score += 1;
  }
  // Title matches weigh more
  const titleHay = v.title.toLowerCase();
  if (mustMatch) for (const t of mustMatch) if (titleHay.includes(t.toLowerCase())) score += 3;
  if (boost) for (const t of boost) if (titleHay.includes(t.toLowerCase())) score += 1;

  return { keep: must, score };
}

export async function searchVideosForTopic(
  queries: string[],
  mustMatch: string[] | undefined,
  boost: string[] | undefined,
  perQuery = 10,
  limit = 8,
): Promise<Video[]> {
  const all = await Promise.all(
    queries.map((q) => searchYouTubeRaw(q, perQuery).catch(() => [] as Video[])),
  );
  const dedup = new Map<string, Video>();
  for (const list of all) {
    for (const v of list) if (!dedup.has(v.videoId)) dedup.set(v.videoId, v);
  }
  const scored = Array.from(dedup.values())
    .map((v) => ({ v, s: scoreVideo(v, mustMatch, boost) }))
    .filter((x) => x.s.keep && x.s.score > 0)
    .sort((a, b) => b.s.score - a.s.score);

  return scored.slice(0, limit).map((x) => x.v);
}

const ARTICLE_PREFERRED = [
  "djtechtools.com",
  "magazine.pioneerdj.com",
  "pioneerdj.com",
  "digitaldjtips.com",
  "djcity.com",
  "pointblankmusicschool.com",
  "routenote.com",
  "musictech.com",
  "phase.systems",
  "mixmag.net",
  "djmag.com",
  "beatportal.com",
  "djprogrammer.com",
  "weddingdj.expert",
  "skratchworx.com",
  "thoseguysrecord.com",
  "rekordbox.com",
];

export async function searchArticlesForTopic(
  queries: string[],
  perQuery = 6,
  limit = 8,
): Promise<Article[]> {
  const all = await Promise.all(
    queries.map((q) =>
      exaSearch({
        query: q,
        numResults: perQuery,
        type: "auto",
        excludeDomains: ["youtube.com", "youtu.be", "tiktok.com", "instagram.com", "facebook.com"],
        contents: { text: { maxCharacters: 600 } },
      })
        .then((d) => d.results ?? [])
        .catch(() => [] as ExaResult[]),
    ),
  );

  const seen = new Set<string>();
  const out: Article[] = [];
  for (const list of all) {
    for (const r of list) {
      if (seen.has(r.url)) continue;
      seen.add(r.url);
      let host = "";
      try {
        host = new URL(r.url).hostname.replace(/^www\./, "");
      } catch {}
      out.push({
        title: r.title || host || r.url,
        url: r.url,
        source: host,
        author: r.author,
        publishedAt: r.publishedDate,
        snippet: r.text?.slice(0, 240),
      });
    }
  }

  // Rank: preferred-domain matches first, then by recency.
  const score = (a: Article) => {
    const idx = ARTICLE_PREFERRED.findIndex((d) => a.source.includes(d));
    return idx >= 0 ? 100 - idx : 0;
  };
  return out.sort((a, b) => {
    const sd = score(b) - score(a);
    if (sd !== 0) return sd;
    return (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
  }).slice(0, limit);
}
