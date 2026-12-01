import { useEffect, useRef } from "react";
import { drawGaugeChart } from "./draw/drawGaugeChart";

type Props = {
  value: number;
  color: string;
  label?: string;
  size?: number;
};

export function GaugeChart({ value, color, label, size = 168 }: Props) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    drawGaugeChart(ref.current, { value, color, label, size });
  }, [value, color, label, size]);

  return (
    <svg
      ref={ref}
      role="img"
      style={{ width: "100%", height: "auto", maxWidth: size }}
    />
  );
}
