"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Home, ListChecks, Table2, BarChart3, ChevronRight, ChevronDown, Disc3 } from "lucide-react";
import { categories } from "@/lib/categories";
import { topics } from "@/lib/topics";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const toggle = (id: string) => setCollapsed((p) => ({ ...p, [id]: !p[id] }));

  return (
    <aside className="w-72 shrink-0 border-r border-border bg-card/50 sticky top-0 h-screen overflow-y-auto">
      <Link href="/" className="block p-5 border-b border-border hover:bg-secondary/30 transition-colors">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Disc3 className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <div className="text-base font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              DJ Guide
            </div>
            <div className="text-[10px] text-muted-foreground -mt-0.5">FLX4 · rekordbox · open format</div>
          </div>
        </div>
      </Link>

      <nav className="p-3 space-y-0.5">
        <NavLink href="/" label="Home" icon={Home} active={pathname === "/"} />
        <NavLink href="/matrix" label="Skills Matrix" icon={Table2} active={pathname === "/matrix"} />
        <NavLink href="/drills" label="Drills" icon={ListChecks} active={pathname?.startsWith("/drills") ?? false} />
        <NavLink href="/progress" label="Progress" icon={BarChart3} active={pathname === "/progress"} />
      </nav>

      <div className="px-3 pb-6 mt-2">
        {[...categories]
          .sort((a, b) => a.order - b.order)
          .map((cat) => {
            const catTopics = topics
              .filter((t) => t.category === cat.id)
              .sort((a, b) => a.order - b.order);
            const isCollapsed = collapsed[cat.id];
            return (
              <div key={cat.id} className="mt-3">
                <button
                  onClick={() => toggle(cat.id)}
                  className="w-full flex items-center justify-between px-2 py-1.5 text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground"
                >
                  <span>{cat.title}</span>
                  {isCollapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                </button>
                {!isCollapsed && (
                  <ul className="mt-1 space-y-0.5">
                    {catTopics.map((t) => {
                      const href = `/topics/${t.slug}`;
                      const active = pathname === href;
                      return (
                        <li key={t.slug}>
                          <Link
                            href={href}
                            className={cn(
                              "block px-2 py-1.5 rounded-md text-sm leading-snug transition-colors",
                              active
                                ? "bg-primary/15 text-foreground border-l-2 border-primary pl-3"
                                : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                            )}
                          >
                            {t.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
      </div>
    </aside>
  );
}

function NavLink({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors",
        active ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground",
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );
}
