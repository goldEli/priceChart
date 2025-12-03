import { Chart } from "./Chart";

export const PriceChart = () => {
  return (
    <div className="w-screen min-h-60 px-4 flex flex-col">
      <Chart />
      <div className="w-full h-9 flex justify-between items-center">
        {["10-29", "10-30", "10-31", "11-1", "11-2"].map((item) => {
          return (
            <div className="text-sm" key={item}>
              {item}
            </div>
          );
        })}
      </div>
    </div>
  );
};
