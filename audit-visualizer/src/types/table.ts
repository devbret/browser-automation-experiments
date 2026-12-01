import type { ReactNode } from "react";

export type Column<T> = {
  key: string;
  header: string;
  render?: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number;
  align?: "left" | "right" | "center";
  headerClassName?: string;
};

export type SortState = { key: string; dir: "asc" | "desc" };
