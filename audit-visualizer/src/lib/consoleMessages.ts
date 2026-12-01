import type { ConsoleMessages } from "../types/audit";
import type { ChartDatum } from "../types/chart";
import { consoleTypeColor } from "./theme";

export function countByType(messages: ConsoleMessages): ChartDatum[] {
  const counts = new Map<string, number>();
  for (const m of messages) counts.set(m.type, (counts.get(m.type) ?? 0) + 1);
  return [...counts.entries()]
    .map(([label, value]) => ({
      label,
      value,
      color: consoleTypeColor(label),
    }))
    .sort((a, b) => b.value - a.value);
}
