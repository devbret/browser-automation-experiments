import type { LinkStatus, LinkStatusReport } from "../types/audit";
import type { ChartDatum } from "../types/chart";
import { statusColor } from "./theme";

const BUCKETS = [
  { label: "2xx OK", color: statusColor(200) },
  { label: "3xx Redirect", color: statusColor(301) },
  { label: "4xx Client", color: statusColor(404) },
  { label: "5xx Server", color: statusColor(500) },
  { label: "Error", color: statusColor("error") },
];

function bucket(status: LinkStatus["status"]): string {
  if (status === "error") return "Error";
  const code = Number(status);
  if (code < 300) return "2xx OK";
  if (code < 400) return "3xx Redirect";
  if (code < 500) return "4xx Client";
  return "5xx Server";
}

export type LinkSummary = {
  buckets: ChartDatum[];
  broken: number;
  healthy: number;
};

export function summarizeLinks(report: LinkStatusReport): LinkSummary {
  const counts = new Map<string, number>();
  for (const l of report)
    counts.set(bucket(l.status), (counts.get(bucket(l.status)) ?? 0) + 1);

  const buckets = BUCKETS.filter((b) => counts.get(b.label)).map((b) => ({
    label: b.label,
    value: counts.get(b.label)!,
    color: b.color,
  }));

  const broken = report.filter(
    (l) => l.status === "error" || Number(l.status) >= 400
  ).length;

  return { buckets, broken, healthy: report.length - broken };
}
