import { useState } from "react";
import {
  AreaChart,
  Area,
  //   XAxis,
  //   YAxis,
  //   CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { klineData } from "./klineData";

// Custom Tooltip Component
const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    // Find the valid value from the payload (either closeLeft or closeRight)
    const dataPoint = payload.find(
      (p: any) => p.value !== null && p.value !== undefined
    );
    if (!dataPoint) return null;

    return (
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          padding: "8px 12px",
          borderRadius: "4px",
          border: "1px solid rgba(36, 193, 141, 1)",
        }}
      >
        <p
          style={{
            color: "rgba(36, 193, 141, 1)",
            margin: 0,
            fontSize: "14px",
            fontWeight: "bold",
          }}
        >
          ${dataPoint.value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

export function Chart() {
  const [activeX, setActiveX] = useState<number | null>(null);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart
        data={klineData}
        onMouseMove={(e: any) => {
          if (e && e.activeCoordinate) {
            setActiveX(e.activeCoordinate.x);
          }
        }}
        onMouseLeave={() => setActiveX(null)}
      >
        <defs>
          {/* Full opacity pattern for left side */}
          <pattern
            id="dotPatternFull"
            x="0"
            y="0"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <rect
              x="2.5"
              y="2.5"
              width="3"
              height="3"
              fill="rgba(16, 170, 111, 1)"
            />
          </pattern>
          {/* Half opacity pattern for right side */}
          <pattern
            id="dotPatternHalf"
            x="0"
            y="0"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <rect
              x="2.5"
              y="2.5"
              width="3"
              height="3"
              fill="rgba(16, 170, 111, 0.5)"
            />
          </pattern>
          {/* Clip path for the left (full opacity) layer */}
          <clipPath id="left-clip">
            <rect x="0" y="0" width={activeX ?? "100%"} height="100%" />
          </clipPath>
        </defs>
        {/* <CartesianGrid strokeDasharray="9 9" /> */}
        {/* <XAxis dataKey="name" /> */}
        {/* <YAxis /> */}
        <Tooltip
          content={<CustomTooltip />}
          cursor={{ stroke: "rgba(36, 193, 141, 0.5)", strokeWidth: 1 }}
        />

        {/* Layer 1: Right Side Style (Half Opacity) - Always rendered as background */}
        <Area
          type="monotone"
          dataKey="close"
          stroke="rgba(36, 193, 141, 0.5)"
          strokeWidth={2}
          fill="url(#dotPatternHalf)"
          fillOpacity={1}
          dot={false}
          isAnimationActive={false}
        />

        {/* Layer 2: Left Side Style (Full Opacity) - Rendered on top and clipped */}
        <Area
          type="monotone"
          dataKey="close"
          stroke="rgba(36, 193, 141, 1)"
          strokeWidth={2}
          fill="url(#dotPatternFull)"
          fillOpacity={1}
          dot={false}
          isAnimationActive={false}
          clipPath="url(#left-clip)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
