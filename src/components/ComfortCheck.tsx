"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Status = "unset" | "learning" | "comfortable";
const STORAGE_KEY = "dj-guide:comfort";

function load(): Record<string, Status> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function save(map: Record<string, Status>) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  window.dispatchEvent(new CustomEvent("dj-guide:comfort-change"));
}

export function useComfortMap() {
  const [map, setMap] = useState<Record<string, Status>>({});
  useEffect(() => {
    setMap(load());
    const onChange = () => setMap(load());
    window.addEventListener("dj-guide:comfort-change", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("dj-guide:comfort-change", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);
  const setStatus = (slug: string, s: Status) => {
    const next = { ...load(), [slug]: s };
    save(next);
    setMap(next);
  };
  return { map, setStatus };
}

export function ComfortCheck({ slug }: { slug: string }) {
  const { map, setStatus } = useComfortMap();
  const status: Status = map[slug] ?? "unset";

  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">
          How comfortable are you?
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={status === "unset" ? "secondary" : "outline"}
            onClick={() => setStatus(slug, "unset")}
          >
            Not yet
          </Button>
          <Button
            size="sm"
            variant={status === "learning" ? "default" : "outline"}
            onClick={() => setStatus(slug, "learning")}
            className={status === "learning" ? "bg-amber-500/30 text-amber-100 hover:bg-amber-500/40" : ""}
          >
            Learning
          </Button>
          <Button
            size="sm"
            variant={status === "comfortable" ? "default" : "outline"}
            onClick={() => setStatus(slug, "comfortable")}
            className={status === "comfortable" ? "bg-emerald-500/30 text-emerald-100 hover:bg-emerald-500/40" : ""}
          >
            <Check className="h-3.5 w-3.5" /> Comfortable
          </Button>
        </div>
        {status !== "unset" && (
          <p className="text-xs text-muted-foreground">Saved locally.</p>
        )}
      </CardContent>
    </Card>
  );
}
