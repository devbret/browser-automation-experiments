import type { AccessibilityReport } from "../types/audit";
import type { ChartDatum } from "../types/chart";
import { impactColors, impactOrder } from "./theme";

export type AccessibilitySummary = {
  byImpact: ChartDatum[];
  elements: number;
  passes: number;
};

export function summarizeAccessibility(
  report: AccessibilityReport
): AccessibilitySummary {
  const byImpact = impactOrder.map((impact) => ({
    label: impact,
    value: report.violations
      .filter((v) => v.impact === impact)
      .reduce((sum, v) => sum + v.nodes.length, 0),
    color: impactColors[impact],
  }));

  return {
    byImpact,
    elements: report.violations.reduce((s, v) => s + v.nodes.length, 0),
    passes: report.passes?.length ?? 0,
  };
}
