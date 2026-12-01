import * as d3 from "d3";

export function resetSvg(
  svgEl: SVGSVGElement,
  width: number,
  height: number,
  x: number,
  y: number
) {
  const svg = d3.select(svgEl);
  svg.selectAll("*").remove();

  return svg
    .attr("viewBox", `0 0 ${width} ${height}`)
    .append("g")
    .attr("transform", `translate(${x},${y})`);
}
