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
          <pattern
            id="dotPattern"
            x="0"
            y="0"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="4" cy="4" r="1.5" fill="rgba(16, 170, 111, 1)" />
          </pattern>
        </defs>
        {/* <CartesianGrid strokeDasharray="9 9" /> */}
        {/* <XAxis dataKey="name" /> */}
        {/* <YAxis /> */}
        {/* <Tooltip /> */}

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
