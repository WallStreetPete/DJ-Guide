"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Clock } from "lucide-react";
import type { Drill } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LevelPill } from "./LevelPill";

const STORAGE_KEY = "dj-guide:drill-done";

function load(): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

export function DrillCard({ drill }: { drill: Drill }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDone(!!load()[drill.id]);
  }, [drill.id]);

  const toggle = () => {
    const next = { ...load(), [drill.id]: !done };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setDone(!done);
  };

  return (
    <Card className={done ? "border-emerald-500/30" : ""}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              <LevelPill level={drill.level} />
              <Badge variant="outline" className="gap-1 text-[10px]">
                <Clock className="h-3 w-3" /> {drill.minutes} min
              </Badge>
              {done && <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30">Done ✓</Badge>}
            </div>
            <h3 className="text-base font-semibold text-foreground">{drill.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{drill.goal}</p>
          </div>
          <label className="flex items-center gap-2 cursor-pointer shrink-0 select-none">
            <input
              type="checkbox"
              checked={done}
              onChange={toggle}
              className="w-5 h-5 rounded border-border bg-secondary accent-emerald-500"
            />
          </label>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="text-xs text-primary hover:underline mt-3 inline-flex items-center gap-1"
        >
          {open ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          {open ? "Hide steps" : "Show steps"}
        </button>

        {open && (
          <div className="mt-3 space-y-3">
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Steps</div>
              <ol className="list-decimal pl-5 text-sm text-foreground/90 space-y-1">
                {drill.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Pass criteria</div>
              <p className="text-sm text-emerald-300">{drill.passCriteria}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
