import { useJson } from "../../hooks/useJson";
import type { CoverageReport } from "../../types/audit";
import { Card } from "../ui/Card";
import { LoadError } from "../ui/LoadError";
import { GaugeChart } from "../charts/GaugeChart";
import { DataTable } from "../ui/DataTable";
import { coverageColumns } from "../tables/coverageColumns";
import {
  coverageFileRows,
  summarizeCoverage,
  type CoverageSummary,
} from "../../lib/coverage";
import { formatBytes } from "../../lib/format";
import { unusedColor } from "../../lib/theme";

function CoverageGauge({
  label,
  summary,
}: {
  label: string;
  summary: CoverageSummary;
}) {
  const pct = summary.unusedPct * 100;
  return (
    <div className="flex flex-col items-center">
      <GaugeChart value={pct} color={unusedColor(pct)} size={140} />
      <span className="mt-1 text-xs font-semibold text-slate-500">
        {label} unused
      </span>
      <span className="text-[11px] text-slate-400">
        {formatBytes(summary.unused)} of {formatBytes(summary.total)}
      </span>
    </div>
  );
}

function CoverageDetails({
  js,
  css,
}: {
  js: CoverageReport;
  css: CoverageReport;
}) {
  const jsSum = summarizeCoverage(js);
  const cssSum = summarizeCoverage(css);
  const rows = coverageFileRows(jsSum, cssSum);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <CoverageGauge label="JS" summary={jsSum} />
        <CoverageGauge label="CSS" summary={cssSum} />
      </div>
      {rows.length > 0 && (
        <DataTable
          columns={coverageColumns}
          rows={rows}
          rowKey={(r, i) => `${r.url}-${i}`}
          filterText={(r) => r.url}
          filterPlaceholder="Filter files…"
          initialSort={{ key: "unused", dir: "desc" }}
          pageSize={6}
        />
      )}
    </div>
  );
}

export function CoveragePanel() {
  const js = useJson<CoverageReport>("/data/js-coverage.json");
  const css = useJson<CoverageReport>("/data/css-coverage.json");
  const error = js.error || css.error;

  return (
    <Card
      title="Code Coverage"
      description="Unused JavaScript & CSS shipped to the browser"
      accent={["#facc15", "#ca8a04"]}
      icon="🧹"
    >
      {error ? (
        <LoadError message={error} />
      ) : js.data === null || css.data === null ? (
        <div className="h-40 animate-pulse rounded-xl bg-slate-100" />
      ) : (
        <CoverageDetails js={js.data} css={css.data} />
      )}
    </Card>
  );
}
