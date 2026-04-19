"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categories } from "@/lib/categories";
import { topics } from "@/lib/topics";
import { drills } from "@/lib/drills";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

type Status = "unset" | "learning" | "comfortable";

export default function ProgressPage() {
  const [comfort, setComfort] = useState<Record<string, Status>>({});
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const reload = () => {
      try {
        setComfort(JSON.parse(localStorage.getItem("dj-guide:comfort") || "{}"));
        setDone(JSON.parse(localStorage.getItem("dj-guide:drill-done") || "{}"));
      } catch {}
    };
    reload();
    window.addEventListener("dj-guide:comfort-change", reload);
    window.addEventListener("storage", reload);
    return () => {
      window.removeEventListener("dj-guide:comfort-change", reload);
      window.removeEventListener("storage", reload);
    };
  }, []);

  const totalTopics = topics.length;
  const comfortableCount = Object.values(comfort).filter((s) => s === "comfortable").length;
  const learningCount = Object.values(comfort).filter((s) => s === "learning").length;
  const drillsDone = Object.values(done).filter(Boolean).length;
  const pct = Math.round((comfortableCount / totalTopics) * 100);

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-10 py-10">
      <h1 className="text-3xl md:text-4xl font-bold text-foreground">Your progress</h1>
      <p className="text-muted-foreground mt-2">Tracked locally. Clear browser data = reset.</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 mb-4">
        <Stat label="Topics comfortable" value={`${comfortableCount} / ${totalTopics}`} />
        <Stat label="Learning" value={learningCount} />
        <Stat label="Drills done" value={`${drillsDone} / ${drills.length}`} />
        <Stat label="Overall" value={`${pct}%`} />
      </div>

      <Progress value={pct} className="mb-10" />

      <div className="space-y-6">
        {[...categories]
          .sort((a, b) => a.order - b.order)
          .map((cat) => {
            const catTopics = topics
              .filter((t) => t.category === cat.id)
              .sort((a, b) => a.order - b.order);
            const catComfortable = catTopics.filter(
              (t) => comfort[t.slug] === "comfortable",
            ).length;
            return (
              <div key={cat.id}>
                <div className="flex items-baseline justify-between mb-2">
                  <h2 className="text-lg font-bold text-foreground">{cat.title}</h2>
                  <span className="text-xs text-muted-foreground">
                    {catComfortable} / {catTopics.length} comfortable
                  </span>
                </div>
                <div className="space-y-1.5">
                  {catTopics.map((t) => {
                    const s = comfort[t.slug] ?? "unset";
                    return (
                      <Link
                        key={t.slug}
                        href={`/topics/${t.slug}`}
                        className="block group"
                      >
                        <Card className="hover:border-primary/40 transition-colors">
                          <CardContent className="p-3 flex items-center justify-between gap-3">
                            <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                              {t.title}
                            </span>
                            <span className="shrink-0">
                              {s === "comfortable" ? (
                                <Badge variant="beginner">comfortable ✓</Badge>
                              ) : s === "learning" ? (
                                <Badge variant="intermediate">learning</Badge>
                              ) : (
                                <span className="text-xs text-muted-foreground/60">not yet</span>
                              )}
                            </span>
                          </CardContent>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="text-2xl font-bold text-foreground">{value}</div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{label}</div>
      </CardContent>
    </Card>
  );
}
