import type { Column } from "../../types/table";
import { Badge } from "../ui/Badge";
import type { CoverageFileRow } from "../../lib/coverage";
import { formatBytes, formatPercent, shortenUrl } from "../../lib/format";
import { palette, unusedColor } from "../../lib/theme";

export const coverageColumns: Column<CoverageFileRow>[] = [
  {
    key: "kind",
    header: "Type",
    sortValue: (r) => r.kind,
    render: (r) => (
      <Badge color={r.kind === "JS" ? palette.js : palette.css}>{r.kind}</Badge>
    ),
  },
  {
    key: "file",
    header: "File",
    sortValue: (r) => r.url,
    render: (r) => (
      <span className="block max-w-[280px] truncate text-slate-600" title={r.url}>
        {shortenUrl(r.url)}
      </span>
    ),
  },
  {
    key: "size",
    header: "Size",
    align: "right",
    sortValue: (r) => r.total,
    render: (r) => (
      <span className="tabular-nums text-slate-500">{formatBytes(r.total)}</span>
    ),
  },
  {
    key: "unused",
    header: "Unused",
    align: "right",
    sortValue: (r) => r.unusedPct,
    render: (r) => (
      <span className="font-semibold tabular-nums text-slate-700">
        {formatBytes(r.unused)}{" "}
        <span style={{ color: unusedColor(r.unusedPct * 100) }}>
          ({formatPercent(r.unusedPct)})
        </span>
      </span>
    ),
  },
];
