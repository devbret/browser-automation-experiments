import { useJson } from "../../hooks/useJson";
import type { LinkStatusReport } from "../../types/audit";
import { AsyncCard } from "../ui/AsyncCard";
import { DonutChart } from "../charts/DonutChart";
import { DataTable } from "../ui/DataTable";
import { linkColumns } from "../tables/linkColumns";
import { summarizeLinks } from "../../lib/links";

export function LinksPanel() {
  const state = useJson<LinkStatusReport>("/data/link-statuses.json");

  return (
    <AsyncCard
      state={state}
      title="Link Status Codes"
      description="Every scanned link by HTTP status bucket"
      accent={["#2dd4bf", "#0d9488"]}
      icon="🔗"
      isEmpty={(d) => d.length === 0}
      emptyMessage="No links found on the page."
    >
      {(data) => {
        const { buckets, broken, healthy } = summarizeLinks(data);
        return (
          <div className="space-y-4">
            <DonutChart
              data={buckets}
              centerValue={data.length}
              centerLabel="links"
            />
            <p className="text-xs text-slate-500">
              <span className="font-bold text-rose-600">{broken}</span> broken or
              failing ·{" "}
              <span className="font-bold text-emerald-600">{healthy}</span>{" "}
              healthy
            </p>
            <DataTable
              columns={linkColumns}
              rows={data}
              rowKey={(r, i) => `${r.link}-${i}`}
              filterText={(r) => `${r.link} ${r.status}`}
              filterPlaceholder="Filter links…"
              initialSort={{ key: "status", dir: "desc" }}
              pageSize={6}
            />
          </div>
        );
      }}
    </AsyncCard>
  );
}
