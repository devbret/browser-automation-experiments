import type { LinkStatus } from "../../types/audit";
import type { Column } from "../../types/table";
import { Badge } from "../ui/Badge";
import { statusColor } from "../../lib/theme";

export const linkColumns: Column<LinkStatus>[] = [
  {
    key: "status",
    header: "Status",
    sortValue: (r) => (r.status === "error" ? 999 : Number(r.status)),
    render: (r) => (
      <Badge color={statusColor(r.status)}>{String(r.status)}</Badge>
    ),
  },
  {
    key: "link",
    header: "URL",
    sortValue: (r) => r.link,
    render: (r) => (
      <a
        href={r.link}
        target="_blank"
        rel="noreferrer"
        className="block max-w-[320px] truncate text-slate-600 hover:text-indigo-600 hover:underline"
        title={r.link}
      >
        {r.link}
      </a>
    ),
  },
];
