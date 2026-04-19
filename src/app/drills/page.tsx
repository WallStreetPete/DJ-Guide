import { drills } from "@/lib/drills";
import { DrillCard } from "@/components/DrillCard";

export default function DrillsPage() {
  const byLevel: Record<string, typeof drills> = {
    beginner: [],
    intermediate: [],
    advanced: [],
    pro: [],
  };
  for (const d of drills) byLevel[d.level].push(d);

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-10">
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">Drills</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl">
          Hands-on exercises to build muscle memory. Each drill has a clear pass criterion — keep
          going until you hit it. Check them off as you go.
        </p>
      </header>

      {(["beginner", "intermediate", "advanced", "pro"] as const).map((level) => {
        const list = byLevel[level];
        if (list.length === 0) return null;
        return (
          <section key={level} className="mb-10">
            <h2 className="text-xl font-bold text-foreground mb-4 capitalize">{level}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {list.map((d) => (
                <DrillCard key={d.id} drill={d} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
