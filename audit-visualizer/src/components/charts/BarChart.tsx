import { useEffect, useRef } from "react";
import { ChartTooltip } from "../ui/ChartTooltip";
import { useChartTooltip } from "../../hooks/useChartTooltip";
import type { BarDatum } from "../../types/chart";
import { drawBarChart } from "./draw/drawBarChart";

type Props = {
  data: BarDatum[];
  width?: number;
  height?: number;
  format?: (v: number) => string;
  rotateLabels?: boolean;
};

export function BarChart({
  data,
  width = 480,
  height = 260,
  format = (v) => String(v),
  rotateLabels = false,
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const { tip, wrapRef, showTip, hideTip } = useChartTooltip();

  useEffect(() => {
    if (!svgRef.current) return;
    drawBarChart(svgRef.current, {
      data,
      width,
      height,
      rotateLabels,
      onHover: (event, d) =>
        showTip(
          event,
          <span>
            <strong>{d.label}</strong>: {format(d.value)}
          </span>
        ),
      onLeave: hideTip,
    });
  }, [data, width, height, format, rotateLabels, showTip, hideTip]);

  return (
    <div ref={wrapRef} className="relative">
      <svg ref={svgRef} style={{ width: "100%", height: "auto" }} />
      <ChartTooltip tip={tip} />
    </div>
  );
}
