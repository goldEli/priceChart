import {
  AreaChart,
  Area,
  //   XAxis,
  //   YAxis,
  //   CartesianGrid,
  //   Tooltip,
  ResponsiveContainer,
} from "recharts";

import { klineData } from "./klineData";

export function Chart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={klineData}>
        <defs>
          <linearGradient id="colorClose" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="rgba(36, 193, 141, 0.4)"
              stopOpacity={0.8}
            />
            <stop
              offset="95%"
              stopColor="rgba(36, 193, 141, 0.1)"
              stopOpacity={0}
            />
          </linearGradient>
        </defs>
        {/* <CartesianGrid strokeDasharray="9 9" /> */}
        {/* <XAxis dataKey="name" /> */}
        {/* <YAxis /> */}
        {/* <Tooltip /> */}

        {/* Green area with gradient fill */}
        <Area
          type="monotone"
          dataKey="close"
          stroke="rgba(36, 193, 141, 1)"
          strokeWidth={2}
          fill="url(#colorClose)"
          fillOpacity={1}
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
