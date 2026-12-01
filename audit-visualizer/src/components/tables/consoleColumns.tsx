import type { ConsoleMessage } from "../../types/audit";
import type { Column } from "../../types/table";
import { Badge } from "../ui/Badge";
import { consoleTypeColor } from "../../lib/theme";

export const consoleColumns: Column<ConsoleMessage>[] = [
  {
    key: "type",
    header: "Type",
    sortValue: (r) => r.type,
    render: (r) => <Badge color={consoleTypeColor(r.type)}>{r.type}</Badge>,
  },
  {
    key: "text",
    header: "Message",
    sortValue: (r) => r.text,
    render: (r) => (
      <span className="block max-w-[360px] truncate font-mono text-xs text-slate-600" title={r.text}>
        {r.text}
      </span>
    ),
  },
];
