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
          ${payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

export function Chart() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Split data based on active index
  const leftData =
    activeIndex !== null ? klineData.slice(0, activeIndex + 1) : klineData;
  const rightData = activeIndex !== null ? klineData.slice(activeIndex) : [];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart
        data={klineData}
        onMouseMove={(e: any) => {
          if (e && e.activeTooltipIndex !== undefined) {
            setActiveIndex(e.activeTooltipIndex);
          }
        }}
        onMouseLeave={() => setActiveIndex(null)}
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
        </defs>
        {/* <CartesianGrid strokeDasharray="9 9" /> */}
        {/* <XAxis dataKey="name" /> */}
        {/* <YAxis /> */}
        <Tooltip
          content={<CustomTooltip />}
          cursor={{ stroke: "rgba(36, 193, 141, 0.5)", strokeWidth: 1 }}
        />

        {/* Left side - full opacity */}
        {activeIndex !== null && (
          <Area
            data={leftData}
            type="monotone"
            dataKey="close"
            stroke="rgba(36, 193, 141, 1)"
            strokeWidth={2}
            fill="url(#dotPatternFull)"
            fillOpacity={1}
            dot={false}
            isAnimationActive={false}
          />
        )}

        {/* Right side - half opacity */}
        {activeIndex !== null && rightData.length > 0 && (
          <Area
            data={rightData}
            type="monotone"
            dataKey="close"
            stroke="rgba(36, 193, 141, 0.5)"
            strokeWidth={2}
            fill="url(#dotPatternHalf)"
            fillOpacity={1}
            dot={false}
            isAnimationActive={false}
          />
        )}

        {/* Default - full opacity when not hovering */}
        {activeIndex === null && (
          <Area
            type="monotone"
            dataKey="close"
            stroke="rgba(36, 193, 141, 1)"
            strokeWidth={2}
            fill="url(#dotPatternFull)"
            fillOpacity={1}
            dot={false}
          />
        )}
      </AreaChart>
    </ResponsiveContainer>
  );
}
