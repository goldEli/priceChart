import {
  LineChart,
  Line,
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
      <LineChart data={klineData}>
        {/* <CartesianGrid strokeDasharray="9 9" /> */}
        {/* <XAxis dataKey="name" /> */}
        {/* <YAxis /> */}
        {/* <Tooltip /> */}

        {/* Green line */}
        <Line
          //   type="monotone"
          dataKey="close"
          stroke="rgba(36, 193, 141, 1)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
