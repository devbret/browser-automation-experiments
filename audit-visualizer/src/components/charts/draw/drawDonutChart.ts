import * as d3 from "d3";
import type { DonutDatum } from "../../../types/chart";
import { resetSvg } from "./svg";

type Options = {
  data: DonutDatum[];
  size: number;
  centerValue?: string | number;
  centerLabel?: string;
  onHover: (event: MouseEvent, datum: DonutDatum) => void;
  onLeave: () => void;
};

export function drawDonutChart(
  svgEl: SVGSVGElement,
  { data, size, centerValue, centerLabel, onHover, onLeave }: Options
) {
  const radius = size / 2;
  const g = resetSvg(svgEl, size, size, radius, radius);

  const pie = d3
    .pie<DonutDatum>()
    .value((d) => d.value)
    .sort(null);

  const arc = d3
    .arc<d3.PieArcDatum<DonutDatum>>()
    .innerRadius(radius * 0.62)
    .outerRadius(radius)
    .cornerRadius(2)
    .padAngle(0.02);

  g.selectAll("path")
    .data(pie(data))
    .enter()
    .append("path")
    .attr("fill", (d) => d.data.color)
    .style("cursor", "pointer")
    .on("mousemove", (event, d) => onHover(event, d.data))
    .on("mouseleave", () => onLeave())
    .transition()
    .duration(800)
    .ease(d3.easeCubicOut)
    .attrTween("d", function (d) {
      const i = d3.interpolate({ startAngle: d.startAngle, endAngle: d.startAngle }, d);
      return (t) => arc(i(t)) as string;
    });

  if (centerValue !== undefined) {
    g.append("text")
      .attr("text-anchor", "middle")
      .attr("dy", centerLabel ? "-0.05em" : "0.35em")
      .attr("font-size", size * 0.22)
      .attr("font-weight", 800)
      .attr("fill", "#1e293b")
      .text(String(centerValue));
  }
  if (centerLabel) {
    g.append("text")
      .attr("text-anchor", "middle")
      .attr("dy", size * 0.14)
      .attr("font-size", size * 0.075)
      .attr("font-weight", 600)
      .attr("fill", "#94a3b8")
      .text(centerLabel);
  }
}
