import { useJson } from "../../hooks/useJson";
import type { AccessibilityReport } from "../../types/audit";
import { AsyncCard } from "../ui/AsyncCard";
import { BarChart } from "../charts/BarChart";
import { DataTable } from "../ui/DataTable";
import { accessibilityColumns } from "../tables/accessibilityColumns";
import { summarizeAccessibility } from "../../lib/accessibility";

export function AccessibilityPanel() {
  const state = useJson<AccessibilityReport>("/data/accessibility-report.json");

  return (
    <AsyncCard
      state={state}
      title="Accessibility Violations"
      description="axe-core findings grouped by impact, with affected elements"
      accent={["#60a5fa", "#2563eb"]}
      icon="♿"
      isEmpty={(d) => d.violations.length === 0}
      emptyIcon="✅"
      emptyMessage="No accessibility violations detected!"
    >
      {(data) => {
        const { byImpact, elements, passes } = summarizeAccessibility(data);
        return (
          <div className="space-y-4">
            <p className="text-xs text-slate-500">
              <span className="font-bold text-rose-600">
                {data.violations.length}
              </span>{" "}
              violations across{" "}
              <span className="font-bold text-slate-700">{elements}</span>{" "}
              elements ·{" "}
              <span className="font-bold text-emerald-600">{passes}</span> checks
              passed
            </p>
            <BarChart data={byImpact} height={200} format={(v) => `${v} elements`} />
            <DataTable
              columns={accessibilityColumns}
              rows={data.violations}
              rowKey={(r) => r.id}
              filterText={(r) => `${r.id} ${r.help} ${r.description}`}
              filterPlaceholder="Filter rules…"
              initialSort={{ key: "elements", dir: "desc" }}
              pageSize={5}
            />
          </div>
        );
      }}
    </AsyncCard>
  );
}
