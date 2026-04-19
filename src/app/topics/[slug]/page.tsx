import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getAdjacentTopics, getTopicBySlug, topics } from "@/lib/topics";
import { categories } from "@/lib/categories";
import { getDrillsByTopic } from "@/lib/drills";
import { VideoList } from "@/components/VideoList";
import { ArticleList } from "@/components/ArticleList";
import { ComfortCheck } from "@/components/ComfortCheck";
import { DrillCard } from "@/components/DrillCard";
import { LevelPill } from "@/components/LevelPill";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) notFound();

  const category = categories.find((c) => c.id === topic.category);
  const { prev, next } = getAdjacentTopics(slug);
  const topicDrills = getDrillsByTopic(slug);

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-10 py-10">
      <nav className="text-xs text-muted-foreground mb-4 flex items-center gap-2">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <span>{category?.title}</span>
      </nav>

      <header className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <LevelPill level={topic.level} />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          {topic.title}
        </h1>
        <p className="text-lg text-muted-foreground mt-3 leading-relaxed">{topic.summary}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
        <div className="lg:col-span-1">
          <ComfortCheck slug={topic.slug} />
        </div>
        {topic.keyConcepts.length > 0 && (
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-4">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  Key concepts
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {topic.keyConcepts.map((k) => (
                    <Badge key={k} variant="secondary" className="font-normal">
                      {k}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <article className="prose-dj mb-10">
        {topic.sections.map((s, i) => (
          <section key={i}>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
            {s.bullets && (
              <ul>
                {s.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>

      {topic.settings && topic.settings.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold text-foreground mb-3">Settings to know</h2>
          <div className="space-y-2">
            {topic.settings.map((s, i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <Badge className="bg-accent/20 text-accent border-accent/30">{s.device}</Badge>
                    <span className="font-semibold text-foreground">{s.name}</span>
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    <span className="text-muted-foreground/70">Where:</span> {s.where}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span className="text-muted-foreground/70">Recommended:</span>{" "}
                    <span className="text-emerald-300">{s.recommended}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span className="text-muted-foreground/70">Why:</span> {s.why}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {topic.cheatsheet && topic.cheatsheet.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold text-foreground mb-3">Cheatsheet</h2>
          <Card>
            <CardContent className="p-5">
              <ul className="space-y-2">
                {topic.cheatsheet.map((c, i) => (
                  <li key={i} className="text-sm text-foreground/90 flex gap-3">
                    <span className="text-primary shrink-0">▸</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      )}

      {topic.commonMistakes && topic.commonMistakes.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold text-foreground mb-3">Common mistakes</h2>
          <Card className="border-destructive/20">
            <CardContent className="p-5">
              <ul className="space-y-2">
                {topic.commonMistakes.map((c, i) => (
                  <li key={i} className="text-sm text-foreground/90 flex gap-3">
                    <span className="text-destructive shrink-0">×</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      )}

      <section className="mb-10">
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="text-xl font-bold text-foreground">Resources</h2>
          <span className="text-xs text-muted-foreground">live results from Exa</span>
        </div>
        <Tabs defaultValue="videos">
          <TabsList>
            <TabsTrigger value="videos">YouTube tutorials</TabsTrigger>
            <TabsTrigger value="articles">Articles & guides</TabsTrigger>
          </TabsList>
          <TabsContent value="videos">
            <VideoList slug={topic.slug} />
          </TabsContent>
          <TabsContent value="articles">
            <ArticleList slug={topic.slug} />
          </TabsContent>
        </Tabs>
      </section>

      {topicDrills.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold text-foreground mb-3">Drills for this topic</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {topicDrills.map((d) => (
              <DrillCard key={d.id} drill={d} />
            ))}
          </div>
        </section>
      )}

      <Separator className="my-8" />

      <nav className="flex items-center justify-between gap-4 text-sm">
        {prev ? (
          <Link href={`/topics/${prev.slug}`} className="block flex-1 max-w-xs group">
            <Card className="hover:border-primary/40 transition-colors">
              <CardContent className="p-3 flex items-center gap-2">
                <ChevronLeft className="h-4 w-4 text-muted-foreground" />
                <div className="min-w-0">
                  <div className="text-xs text-muted-foreground">Previous</div>
                  <div className="text-foreground font-medium mt-0.5 truncate">{prev.title}</div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ) : <div className="flex-1" />}
        {next ? (
          <Link href={`/topics/${next.slug}`} className="block flex-1 max-w-xs group">
            <Card className="hover:border-primary/40 transition-colors">
              <CardContent className="p-3 flex items-center justify-end gap-2 text-right">
                <div className="min-w-0">
                  <div className="text-xs text-muted-foreground">Next</div>
                  <div className="text-foreground font-medium mt-0.5 truncate">{next.title}</div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
        ) : <div className="flex-1" />}
      </nav>
    </div>
  );
}
