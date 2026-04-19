import { NextRequest, NextResponse } from "next/server";
import { getTopicBySlug } from "@/lib/topics";
import { searchArticlesForTopic } from "@/lib/exa";

export const runtime = "nodejs";
export const revalidate = 60 * 60 * 24 * 7;

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");

  if (!slug) return NextResponse.json({ error: "missing slug" }, { status: 400 });

  try {
    const topic = getTopicBySlug(slug);
    if (!topic) return NextResponse.json({ error: "topic not found" }, { status: 404 });
    const queries = topic.articleQueries ?? [topic.title];
    const articles = await searchArticlesForTopic(queries, 6, 8);
    return NextResponse.json({ articles });
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
