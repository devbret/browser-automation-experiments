import { useJson } from "../../hooks/useJson";
import type { ConsoleMessages } from "../../types/audit";
import { AsyncCard } from "../ui/AsyncCard";
import { DonutChart } from "../charts/DonutChart";
import { DataTable } from "../ui/DataTable";
import { consoleColumns } from "../tables/consoleColumns";
import { countByType } from "../../lib/consoleMessages";

export function ConsolePanel() {
  const state = useJson<ConsoleMessages>("/data/console-logs.json");

  return (
    <AsyncCard
      state={state}
      title="Console Output"
      description="Browser console messages captured during load"
      accent={["#818cf8", "#4f46e5"]}
      icon="🖥️"
      isEmpty={(d) => d.length === 0}
      emptyIcon="🤫"
      emptyMessage="The console stayed quiet."
    >
      {(data) => (
        <div className="space-y-4">
          <DonutChart
            data={countByType(data)}
            centerValue={data.length}
            centerLabel="messages"
          />
          <DataTable
            columns={consoleColumns}
            rows={data}
            rowKey={(_, i) => i}
            filterText={(r) => `${r.type} ${r.text}`}
            filterPlaceholder="Filter messages…"
            pageSize={6}
          />
        </div>
      )}
    </AsyncCard>
  );
}
