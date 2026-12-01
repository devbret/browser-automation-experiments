export type ChartDatum = { label: string; value: number; color: string };

export type BarDatum = ChartDatum;
export type DonutDatum = ChartDatum;
export type HBarDatum = ChartDatum & { tooltip?: string };
