import { useEffect, useRef } from "react";
import { ChartTooltip } from "../ui/ChartTooltip";
import { useChartTooltip } from "../../hooks/useChartTooltip";
import type { HBarDatum } from "../../types/chart";
import { drawHBarChart } from "./draw/drawHBarChart";

type Props = {
  data: HBarDatum[];
  rowHeight?: number;
  format?: (v: number) => string;
  labelWidth?: number;
};

export function HBarChart({
  data,
  rowHeight = 26,
  format = (v) => String(v),
  labelWidth = 150,
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const { tip, wrapRef, showTip, hideTip } = useChartTooltip();

  useEffect(() => {
    if (!svgRef.current) return;
    drawHBarChart(svgRef.current, {
      data,
      rowHeight,
      labelWidth,
      format,
      onHover: (event, d) =>
        showTip(
          event,
          <span>
            <strong>{d.label}</strong>
            <br />
            {d.tooltip ?? format(d.value)}
          </span>
        ),
      onLeave: hideTip,
    });
  }, [data, rowHeight, format, labelWidth, showTip, hideTip]);

  return (
    <div ref={wrapRef} className="relative">
      <svg ref={svgRef} style={{ width: "100%", height: "auto" }} />
      <ChartTooltip tip={tip} />
    </div>
  );
}
