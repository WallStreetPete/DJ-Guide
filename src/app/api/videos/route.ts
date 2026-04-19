import { NextRequest, NextResponse } from "next/server";
import { getTopicBySlug } from "@/lib/topics";
import { searchVideosForTopic, searchYouTubeRaw } from "@/lib/exa";

export const runtime = "nodejs";
export const revalidate = 60 * 60 * 24 * 7;

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");
  const q = searchParams.get("q");

  try {
    if (slug) {
      const topic = getTopicBySlug(slug);
      if (!topic) return NextResponse.json({ error: "topic not found" }, { status: 404 });
      const videos = await searchVideosForTopic(
        topic.videoQueries,
        topic.videoMustMatch,
        topic.videoBoost,
        10,
        8,
      );
      return NextResponse.json({ videos });
    }
    if (q) {
      const videos = await searchYouTubeRaw(q, 10);
      return NextResponse.json({ videos });
    }
    return NextResponse.json({ error: "missing slug or q param" }, { status: 400 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
