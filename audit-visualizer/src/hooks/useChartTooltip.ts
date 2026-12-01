import * as d3 from "d3";
import { useCallback, useRef, useState, type ReactNode } from "react";

export type Tip = { x: number; y: number; content: ReactNode } | null;

export function useChartTooltip() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<Tip>(null);

  const showTip = useCallback((event: MouseEvent, content: ReactNode) => {
    const [x, y] = d3.pointer(event, wrapRef.current);
    setTip({ x, y, content });
  }, []);

  const hideTip = useCallback(() => setTip(null), []);

  return { tip, wrapRef, showTip, hideTip };
}
