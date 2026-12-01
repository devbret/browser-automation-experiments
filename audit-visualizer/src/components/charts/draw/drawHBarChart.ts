import * as d3 from "d3";
import type { HBarDatum } from "../../../types/chart";
import { resetSvg } from "./svg";

const WIDTH = 480;

type Options = {
  data: HBarDatum[];
  rowHeight: number;
  labelWidth: number;
  format: (v: number) => string;
  onHover: (event: MouseEvent, datum: HBarDatum) => void;
  onLeave: () => void;
};

export function drawHBarChart(
  svgEl: SVGSVGElement,
  { data, rowHeight, labelWidth, format, onHover, onLeave }: Options
) {
  const margin = { top: 6, right: 44, bottom: 6, left: labelWidth };
  const height = margin.top + margin.bottom + data.length * rowHeight;
  const w = WIDTH - margin.left - margin.right;
  const h = height - margin.top - margin.bottom;

  const g = resetSvg(svgEl, WIDTH, height, margin.left, margin.top);

  const y = d3
    .scaleBand<string>()
    .domain(data.map((d) => d.label))
    .range([0, h])
    .padding(0.22);

  const x = d3
    .scaleLinear()
    .domain([0, d3.max(data, (d) => d.value) || 1])
    .range([0, w]);

  g.append("g")
    .call(d3.axisLeft(y).tickSize(0))
    .call((sel) => sel.select(".domain").remove())
    .selectAll("text")
    .attr("fill", "#475569")
    .style("font-size", "11px");

  const rows = g
    .selectAll("g.row")
    .data(data)
    .enter()
    .append("g")
    .attr("class", "row")
    .style("cursor", "pointer")
    .on("mousemove", (event, d) => onHover(event, d))
    .on("mouseleave", () => onLeave());

  rows
    .append("rect")
    .attr("y", (d) => y(d.label)!)
    .attr("height", y.bandwidth())
    .attr("x", 0)
    .attr("rx", 4)
    .attr("fill", (d) => d.color)
    .attr("width", 0)
    .transition()
    .duration(750)
    .ease(d3.easeCubicOut)
    .delay((_, i) => i * 35)
    .attr("width", (d) => Math.max(2, x(d.value)));

  rows
    .append("text")
    .attr("y", (d) => y(d.label)! + y.bandwidth() / 2)
    .attr("dy", "0.35em")
    .attr("x", (d) => Math.max(2, x(d.value)) + 6)
    .attr("fill", "#475569")
    .style("font-size", "11px")
    .style("font-weight", 600)
    .text((d) => format(d.value));
}
