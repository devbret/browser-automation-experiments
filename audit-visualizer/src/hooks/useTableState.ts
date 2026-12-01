import { useMemo, useState } from "react";
import type { Column, SortState } from "../types/table";

type TableStateOptions<T> = {
  columns: Column<T>[];
  rows: T[];
  filterText?: (row: T) => string;
  initialSort?: SortState;
  pageSize: number;
};

export function useTableState<T>({
  columns,
  rows,
  filterText,
  initialSort,
  pageSize,
}: TableStateOptions<T>) {
  const [query, setQueryText] = useState("");
  const [sort, setSort] = useState<SortState | null>(initialSort ?? null);
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(() => {
    if (!filterText || !query.trim()) return rows;
    const q = query.trim().toLowerCase();
    return rows.filter((r) => filterText(r).toLowerCase().includes(q));
  }, [rows, query, filterText]);

  const sorted = useMemo(() => {
    if (!sort) return filtered;
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sortValue) return filtered;
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const av = col.sortValue!(a);
      const bv = col.sortValue!(b);
      if (av < bv) return -1 * dir;
      if (av > bv) return 1 * dir;
      return 0;
    });
  }, [filtered, sort, columns]);

  const visible = expanded ? sorted : sorted.slice(0, pageSize);

  const setQuery = (value: string) => {
    setQueryText(value);
    setExpanded(false);
  };

  const toggleSort = (key: string) =>
    setSort((prev) =>
      prev?.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" }
    );

  const toggleExpanded = () => setExpanded((v) => !v);

  return {
    query,
    setQuery,
    sort,
    toggleSort,
    expanded,
    toggleExpanded,
    visible,
    total: sorted.length,
  };
}
