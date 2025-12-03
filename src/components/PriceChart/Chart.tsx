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
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={klineData}>
        <defs>
          <pattern
            id="dotPattern"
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
        </defs>
        {/* <CartesianGrid strokeDasharray="9 9" /> */}
        {/* <XAxis dataKey="name" /> */}
        {/* <YAxis /> */}
        <Tooltip
          content={<CustomTooltip />}
          cursor={{ stroke: "rgba(36, 193, 141, 0.5)", strokeWidth: 1 }}
        />

        {/* Green area with dot pattern fill */}
        <Area
          type="monotone"
          dataKey="close"
          stroke="rgba(36, 193, 141, 1)"
          strokeWidth={2}
          fill="url(#dotPattern)"
          fillOpacity={1}
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
