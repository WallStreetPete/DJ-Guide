import Link from "next/link";
import { ArrowRight, ListChecks, Table2 } from "lucide-react";
import { categories } from "@/lib/categories";
import { topics } from "@/lib/topics";
import { drills } from "@/lib/drills";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LevelPill } from "@/components/LevelPill";

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-10">
      <header className="mb-10">
        <div className="inline-block text-xs uppercase tracking-widest text-primary font-semibold mb-3">
          The complete guide
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          DJing on the{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            DDJ-FLX4
          </span>
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-lg">
          A holistic encyclopedia for open-format DJing — beatmatching, transitions, stems,
          scratching, rekordbox setup. Every topic ships with curated YouTube tutorials, articles,
          and hands-on drills.
        </p>
        <div className="mt-6 flex items-center gap-3 flex-wrap">
          <Button asChild>
            <Link href="/topics/flx4-overview">
              Start at the FLX4 hardware tour <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/matrix">
              <Table2 className="h-4 w-4" /> Skills matrix
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/drills">
              <ListChecks className="h-4 w-4" /> Drills
            </Link>
          </Button>
        </div>
      </header>

      <section className="mb-10">
        <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">Quick stats</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Stat label="Skills" value={topics.length} />
          <Stat label="Categories" value={categories.length} />
          <Stat label="Drills" value={drills.length} />
          <Stat label="Live videos & articles" value="via Exa" />
        </div>
      </section>

      <section className="space-y-8">
        {[...categories]
          .sort((a, b) => a.order - b.order)
          .map((cat) => {
            const catTopics = topics
              .filter((t) => t.category === cat.id)
              .sort((a, b) => a.order - b.order);
            return (
              <div key={cat.id}>
                <div className="flex items-baseline justify-between mb-2">
                  <h2 className="text-xl font-bold text-foreground">{cat.title}</h2>
                  <span className="text-xs text-muted-foreground">{catTopics.length} topics</span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{cat.blurb}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {catTopics.map((t) => (
                    <Link key={t.slug} href={`/topics/${t.slug}`} className="block group">
                      <Card className="h-full hover:border-primary/40 transition-colors">
                        <CardContent className="p-4">
                          <div className="mb-2">
                            <LevelPill level={t.level} />
                          </div>
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {t.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2">
                            {t.summary}
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
      </section>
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
