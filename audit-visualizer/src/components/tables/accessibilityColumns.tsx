import type { AxeViolation } from "../../types/audit";
import type { Column } from "../../types/table";
import { Badge } from "../ui/Badge";
import { impactColors, impactOrder } from "../../lib/theme";

export const accessibilityColumns: Column<AxeViolation>[] = [
  {
    key: "impact",
    header: "Impact",
    sortValue: (r) => impactOrder.indexOf((r.impact ?? "minor") as never),
    render: (r) => (
      <Badge color={impactColors[r.impact ?? "unknown"]}>
        {r.impact ?? "n/a"}
      </Badge>
    ),
  },
  {
    key: "rule",
    header: "Rule",
    sortValue: (r) => r.id,
    render: (r) => (
      <div>
        <span className="font-semibold text-slate-800">{r.id}</span>
        <p className="text-xs text-slate-500">{r.help}</p>
      </div>
    ),
  },
  {
    key: "elements",
    header: "Elements",
    align: "right",
    sortValue: (r) => r.nodes.length,
    render: (r) => (
      <span className="font-semibold tabular-nums text-slate-700">
        {r.nodes.length}
      </span>
    ),
  },
];
