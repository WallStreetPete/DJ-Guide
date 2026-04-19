"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ChevronUp, ChevronDown, ChevronsUpDown, ArrowUpRight, Search } from "lucide-react";
import { topics } from "@/lib/topics";
import { categories } from "@/lib/categories";
import { drills } from "@/lib/drills";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Status = "unset" | "learning" | "comfortable";
type SortKey = "category" | "title" | "level" | "status" | "drills";

const COMFORT_KEY = "dj-guide:comfort";
const NOTES_KEY = "dj-guide:notes";
const DRILL_KEY = "dj-guide:drill-done";

function load<T>(key: string): T {
  if (typeof window === "undefined") return {} as T;
  try {
    return JSON.parse(localStorage.getItem(key) || "{}") as T;
  } catch {
    return {} as T;
  }
}

export default function MatrixPage() {
  const [comfort, setComfort] = useState<Record<string, Status>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [drillDone, setDrillDone] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortKey, setSortKey] = useState<SortKey>("category");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    setComfort(load<Record<string, Status>>(COMFORT_KEY));
    setNotes(load<Record<string, string>>(NOTES_KEY));
    setDrillDone(load<Record<string, boolean>>(DRILL_KEY));
    const onChange = () => {
      setComfort(load<Record<string, Status>>(COMFORT_KEY));
      setNotes(load<Record<string, string>>(NOTES_KEY));
      setDrillDone(load<Record<string, boolean>>(DRILL_KEY));
    };
    window.addEventListener("dj-guide:comfort-change", onChange);
    window.addEventListener("dj-guide:notes-change", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("dj-guide:comfort-change", onChange);
      window.removeEventListener("dj-guide:notes-change", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const setStatus = (slug: string, s: Status) => {
    const next = { ...comfort, [slug]: s };
    setComfort(next);
    localStorage.setItem(COMFORT_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent("dj-guide:comfort-change"));
  };

  const setNote = (slug: string, value: string) => {
    const next = { ...notes, [slug]: value };
    setNotes(next);
    localStorage.setItem(NOTES_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent("dj-guide:notes-change"));
  };

  const drillCountFor = (slug: string) => {
    const topicDrills = drills.filter((d) => d.relatedTopics.includes(slug));
    const done = topicDrills.filter((d) => drillDone[d.id]).length;
    return { done, total: topicDrills.length };
  };

  const filtered = useMemo(() => {
    const fl = filter.trim().toLowerCase();
    const items = topics
      .map((t) => {
        const cat = categories.find((c) => c.id === t.category);
        const status: Status = comfort[t.slug] ?? "unset";
        const dc = drillCountFor(t.slug);
        return { topic: t, category: cat, status, drillCount: dc };
      })
      .filter(({ topic, category, status }) => {
        if (categoryFilter !== "all" && topic.category !== categoryFilter) return false;
        if (levelFilter !== "all" && topic.level !== levelFilter) return false;
        if (statusFilter !== "all" && status !== statusFilter) return false;
        if (fl) {
          const hay = `${topic.title} ${topic.summary} ${category?.title ?? ""} ${
            notes[topic.slug] ?? ""
          }`.toLowerCase();
          if (!hay.includes(fl)) return false;
        }
        return true;
      });

    items.sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case "category":
          cmp =
            (a.category?.order ?? 0) - (b.category?.order ?? 0) ||
            a.topic.order - b.topic.order;
          break;
        case "title":
          cmp = a.topic.title.localeCompare(b.topic.title);
          break;
        case "level": {
          const order = { beginner: 0, intermediate: 1, advanced: 2, pro: 3 };
          cmp = order[a.topic.level] - order[b.topic.level];
          break;
        }
        case "status": {
          const order = { unset: 0, learning: 1, comfortable: 2 };
          cmp = order[a.status] - order[b.status];
          break;
        }
        case "drills":
          cmp = a.drillCount.done - b.drillCount.done;
          break;
      }
      return sortDir === "asc" ? cmp : -cmp;
    });

    return items;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, categoryFilter, levelFilter, statusFilter, sortKey, sortDir, comfort, notes, drillDone]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const exportCSV = () => {
    const rows = [["Category", "Skill", "Level", "Status", "Drills done", "Notes"]];
    for (const it of filtered) {
      rows.push([
        it.category?.title ?? "",
        it.topic.title,
        it.topic.level,
        it.status,
        `${it.drillCount.done}/${it.drillCount.total}`,
        notes[it.topic.slug] ?? "",
      ]);
    }
    const csv = rows
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `dj-guide-skills-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8">
      <header className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">Skills Matrix</h1>
        <p className="text-muted-foreground mt-2">
          Every skill in one table. Set comfort, take notes, see drill progress. All saved locally
          in your browser.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search title, summary, your notes…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="pl-9"
          />
        </div>
        <FilterSelect
          value={categoryFilter}
          onChange={setCategoryFilter}
          placeholder="Category"
          options={[
            { value: "all", label: "All categories" },
            ...categories.map((c) => ({ value: c.id, label: c.title })),
          ]}
        />
        <FilterSelect
          value={levelFilter}
          onChange={setLevelFilter}
          placeholder="Level"
          options={[
            { value: "all", label: "All levels" },
            { value: "beginner", label: "Beginner" },
            { value: "intermediate", label: "Intermediate" },
            { value: "advanced", label: "Advanced" },
            { value: "pro", label: "Pro" },
          ]}
        />
        <FilterSelect
          value={statusFilter}
          onChange={setStatusFilter}
          placeholder="Status"
          options={[
            { value: "all", label: "All statuses" },
            { value: "unset", label: "Not yet" },
            { value: "learning", label: "Learning" },
            { value: "comfortable", label: "Comfortable" },
          ]}
        />
        <button
          onClick={exportCSV}
          className="ml-auto inline-flex h-9 items-center px-3 rounded-md border border-border text-sm hover:bg-secondary"
        >
          Export CSV
        </button>
      </div>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <SortableHead label="Category" k="category" sortKey={sortKey} sortDir={sortDir} onClick={toggleSort} />
              <SortableHead label="Skill" k="title" sortKey={sortKey} sortDir={sortDir} onClick={toggleSort} />
              <SortableHead label="Level" k="level" sortKey={sortKey} sortDir={sortDir} onClick={toggleSort} />
              <SortableHead label="Comfort" k="status" sortKey={sortKey} sortDir={sortDir} onClick={toggleSort} />
              <SortableHead label="Drills" k="drills" sortKey={sortKey} sortDir={sortDir} onClick={toggleSort} />
              <TableHead>Notes</TableHead>
              <TableHead className="w-12 text-right pr-4">Open</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map(({ topic, category, status, drillCount }) => (
              <TableRow key={topic.slug} className="align-top">
                <TableCell className="text-xs uppercase tracking-wider text-muted-foreground whitespace-nowrap">
                  {category?.title}
                </TableCell>
                <TableCell>
                  <Link
                    href={`/topics/${topic.slug}`}
                    className="font-medium text-foreground hover:text-primary"
                  >
                    {topic.title}
                  </Link>
                  <div className="text-xs text-muted-foreground mt-0.5 line-clamp-2 max-w-md">
                    {topic.summary}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={topic.level}>{topic.level}</Badge>
                </TableCell>
                <TableCell className="min-w-[150px]">
                  <Select value={status} onValueChange={(v) => setStatus(topic.slug, v as Status)}>
                    <SelectTrigger className="h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unset">Not yet</SelectItem>
                      <SelectItem value="learning">Learning</SelectItem>
                      <SelectItem value="comfortable">Comfortable ✓</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="text-sm whitespace-nowrap">
                  {drillCount.total > 0 ? (
                    <span className="text-muted-foreground">
                      <span className={drillCount.done > 0 ? "text-emerald-300 font-medium" : ""}>
                        {drillCount.done}
                      </span>{" "}
                      / {drillCount.total}
                    </span>
                  ) : (
                    <span className="text-muted-foreground/50 text-xs">—</span>
                  )}
                </TableCell>
                <TableCell className="min-w-[260px] max-w-md">
                  <Textarea
                    value={notes[topic.slug] ?? ""}
                    onChange={(e) => setNote(topic.slug, e.target.value)}
                    placeholder="Your notes…"
                    className="min-h-[40px] text-xs"
                    rows={2}
                  />
                </TableCell>
                <TableCell className="text-right pr-4">
                  <Link
                    href={`/topics/${topic.slug}`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-muted-foreground py-12">
                  No skills match your filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      <div className="text-xs text-muted-foreground mt-4">
        {filtered.length} of {topics.length} skills shown.
      </div>
    </div>
  );
}

function FilterSelect({
  value,
  onChange,
  placeholder,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  options: { value: string; label: string }[];
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-[170px] h-9">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function SortableHead({
  label,
  k,
  sortKey,
  sortDir,
  onClick,
}: {
  label: string;
  k: SortKey;
  sortKey: SortKey;
  sortDir: "asc" | "desc";
  onClick: (k: SortKey) => void;
}) {
  const active = sortKey === k;
  return (
    <TableHead>
      <button
        onClick={() => onClick(k)}
        className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
      >
        {label}
        {active ? (
          sortDir === "asc" ? (
            <ChevronUp className="h-3 w-3" />
          ) : (
            <ChevronDown className="h-3 w-3" />
          )
        ) : (
          <ChevronsUpDown className="h-3 w-3 opacity-50" />
        )}
      </button>
    </TableHead>
  );
}
