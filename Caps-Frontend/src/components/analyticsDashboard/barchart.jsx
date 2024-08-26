import * as React from "react";
import { BarChart } from "@mui/x-charts/BarChart";
import { axisClasses } from "@mui/x-charts/ChartsAxis";
import { dataset } from "./dataset";
import { useTheme } from "next-themes";

const tickValues = ["1 July", "8 July", "15 July", "22 July", "29 July"]

const barchart = ({ isCostTabel }) => {
  const { theme } = useTheme();

  const chartSetting = {
    series: [{ dataKey: "spend", color: (theme === "dark") ? "#1877F2" : "#1877F2", width: "12px" }],
    height: 300,

    sx: {
      [`& .${axisClasses.directionY} .${axisClasses.label}`]: {
        transform: "translateX(-20px)",
      },
      [`& MuiBar-root`]: {
        width: "12px !important",
        maxWidth: "12px !important",
      },
    },
  };

  return (
    <div style={{ width: "100%" }}>
      <BarChart
        dataset={dataset}
        xAxis={[
          {
            scaleType: "band",
            dataKey: "Date",
          },
        ]}
        yAxis={[
          {
            valueFormatter: (value) =>
              isCostTabel ? `Rs ${value}` : `${value} min`,
          },
        ]}
        {...chartSetting}
      />
    </div>
  );
};

export default barchart;
