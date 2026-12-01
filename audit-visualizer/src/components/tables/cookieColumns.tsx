import type { Cookie } from "../../types/audit";
import type { Column } from "../../types/table";
import { Badge } from "../ui/Badge";

export const cookieColumns: Column<Cookie>[] = [
  {
    key: "name",
    header: "Name",
    sortValue: (r) => r.name,
    render: (r) => (
      <span className="font-mono text-xs font-semibold text-slate-700">
        {r.name}
      </span>
    ),
  },
  {
    key: "domain",
    header: "Domain",
    sortValue: (r) => r.domain ?? "",
    render: (r) => <span className="text-xs text-slate-500">{r.domain}</span>,
  },
  {
    key: "flags",
    header: "Flags",
    render: (r) => (
      <div className="flex flex-wrap gap-1">
        {r.secure && <Badge color="#10b981">Secure</Badge>}
        {r.httpOnly && <Badge color="#3b82f6">HttpOnly</Badge>}
        {r.sameSite && <Badge color="#8b5cf6">SameSite={String(r.sameSite)}</Badge>}
      </div>
    ),
  },
];
