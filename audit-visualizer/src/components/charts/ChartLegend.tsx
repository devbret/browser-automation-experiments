import type { ChartDatum } from "../../types/chart";

export function ChartLegend({ items }: { items: ChartDatum[] }) {
  return (
    <ul className="grid w-full grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-1">
      {items.map((d) => (
        <li key={d.label} className="flex items-center gap-2 text-xs">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: d.color }}
          />
          <span className="text-slate-600">{d.label}</span>
          <span className="ml-auto font-semibold tabular-nums text-slate-800">
            {d.value}
          </span>
        </li>
      ))}
    </ul>
  );
}
