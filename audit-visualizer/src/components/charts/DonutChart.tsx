import { useEffect, useRef } from "react";
import { ChartTooltip } from "../ui/ChartTooltip";
import { useChartTooltip } from "../../hooks/useChartTooltip";
import type { DonutDatum } from "../../types/chart";
import { ChartLegend } from "./ChartLegend";
import { drawDonutChart } from "./draw/drawDonutChart";

type Props = {
  data: DonutDatum[];
  centerValue?: string | number;
  centerLabel?: string;
  size?: number;
};

export function DonutChart({
  data,
  centerValue,
  centerLabel,
  size = 200,
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const { tip, wrapRef, showTip, hideTip } = useChartTooltip();

  const total = data.reduce((s, d) => s + d.value, 0);

  useEffect(() => {
    if (!svgRef.current) return;
    drawDonutChart(svgRef.current, {
      data,
      size,
      centerValue,
      centerLabel,
      onHover: (event, d) => {
        const pct = total > 0 ? Math.round((d.value / total) * 100) : 0;
        showTip(
          event,
          <span>
            <strong>{d.label}</strong>: {d.value} ({pct}%)
          </span>
        );
      },
      onLeave: hideTip,
    });
  }, [data, centerValue, centerLabel, size, total, showTip, hideTip]);

  return (
    <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-5">
      <div ref={wrapRef} className="relative shrink-0" style={{ width: size }}>
        <svg ref={svgRef} style={{ width: "100%", height: "auto" }} />
        <ChartTooltip tip={tip} />
      </div>
      <ChartLegend items={data} />
    </div>
  );
}
