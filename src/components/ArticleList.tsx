"use client";

import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import type { Article } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export function ArticleList({ slug }: { slug: string }) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetch(`/api/articles?slug=${encodeURIComponent(slug)}`)
      .then(async (r) => {
        if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || `HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (!cancelled) setArticles(data.articles || []);
      })
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="p-4">
            <Skeleton className="h-4 w-3/4 mb-2" />
            <Skeleton className="h-3 w-full mb-1" />
            <Skeleton className="h-3 w-2/3" />
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-6 text-sm border-destructive/30 bg-destructive/5">
        <div className="text-destructive font-medium mb-1">Couldn&apos;t load articles</div>
        <div className="text-muted-foreground">{error}</div>
      </Card>
    );
  }

  if (articles.length === 0) {
    return <Card className="p-6 text-sm text-muted-foreground">No articles found for this topic.</Card>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {articles.map((a) => (
        <a
          key={a.url}
          href={a.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block group"
        >
          <Card className="p-4 hover:border-primary/50 transition-colors h-full">
            <div className="flex items-start justify-between gap-2 mb-1">
              <Badge variant="outline" className="text-[10px] uppercase tracking-wider">
                {a.source || "article"}
              </Badge>
              <ExternalLink className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary shrink-0" />
            </div>
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
              {a.title}
            </h3>
            {a.snippet && (
              <p className="text-xs text-muted-foreground mt-2 line-clamp-3">{a.snippet}</p>
            )}
            {a.publishedAt && (
              <div className="text-[10px] text-muted-foreground mt-2">
                {new Date(a.publishedAt).toLocaleDateString()}
              </div>
            )}
          </Card>
        </a>
      ))}
    </div>
  );
}
