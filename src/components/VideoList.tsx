"use client";

import { useEffect, useState } from "react";
import { Play, ExternalLink } from "lucide-react";
import type { Video } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function VideoList({ slug }: { slug: string }) {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setActive(null);
    fetch(`/api/videos?slug=${encodeURIComponent(slug)}`)
      .then(async (r) => {
        if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || `HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (!cancelled) setVideos(data.videos || []);
      })
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="overflow-hidden">
            <Skeleton className="aspect-video w-full" />
            <div className="p-3 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-6 text-sm border-destructive/30 bg-destructive/5">
        <div className="text-destructive font-medium mb-1">Couldn&apos;t load videos</div>
        <div className="text-muted-foreground">{error}</div>
      </Card>
    );
  }

  if (videos.length === 0) {
    return (
      <Card className="p-6 text-sm text-muted-foreground">
        No tightly-matching videos found. Try a wider search from the home page.
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {videos.map((v) => (
        <Card key={v.videoId} className="overflow-hidden group hover:border-primary/40 transition-colors">
          {active === v.videoId ? (
            <div className="aspect-video w-full bg-black">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${v.videoId}?autoplay=1`}
                title={v.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <button
              onClick={() => setActive(v.videoId)}
              className="block w-full aspect-video relative bg-black overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={v.thumbnail}
                alt={v.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 flex items-center justify-center transition-colors">
                <div className="w-14 h-14 rounded-full bg-primary/90 group-hover:bg-primary flex items-center justify-center shadow-lg">
                  <Play className="h-6 w-6 text-primary-foreground fill-current ml-1" />
                </div>
              </div>
            </button>
          )}
          <div className="p-3">
            <div className="text-sm font-semibold text-foreground leading-snug line-clamp-2">
              {v.title}
            </div>
            <div className="text-xs text-muted-foreground mt-1.5 flex items-center gap-2">
              {v.channel && <span className="font-medium">{v.channel}</span>}
              {v.publishedAt && (
                <span>· {new Date(v.publishedAt).toLocaleDateString()}</span>
              )}
            </div>
            <a
              href={v.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline"
            >
              YouTube <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </Card>
      ))}
    </div>
  );
}
