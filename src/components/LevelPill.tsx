import { Badge } from "@/components/ui/badge";
import type { Level } from "@/lib/types";

export function LevelPill({ level }: { level: Level }) {
  return <Badge variant={level}>{level}</Badge>;
}
