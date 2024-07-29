// // BarChart.jsx
// import React from "react";
// import { Bar } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
// } from "chart.js";


// const BarChart = () => {
//   const data = {
//     labels: [
//       "01 Jul",
//       "02 Jul",
//       "03 Jul",
//       "04 Jul",
//       "05 Jul",
//       "06 Jul",
//       "07 Jul",
//       "08 Jul",
//       "15 Jul",
//       "16 Jul",
//       "17 Jul",
//       "18 Jul",
//       "19 Jul",
//       "20 Jul",
//       "21 Jul",
//     ],
//     datasets: [
//       {
//         label: "Eng/Hin",
//         data: [10, 75, 85, 45, 65, 115, 125, 135, 15, 25, 35, 45, 55, 65, 75],
//         backgroundColor: "rgba(24, 119, 242, 1)",
//         borderColor: "rgba(54, 162, 235, 1)",
//         borderWidth: 1,
//       },
//       {
//         label: "Hinglish",
//         data: [5, 15, 25, 35, 45, 55, 65, 75, 85, 95, 105, 115, 125, 135, 145],
//         backgroundColor: "rgba(251, 84, 195, 1)",
//         borderColor: "rgba(255, 99, 132, 1)",
//         borderWidth: 1,
//       },
//     ],
//   };

//   const options = {
//     responsive: true,
//     scales: {
//       x: {
//         stacked: true,
//         grid: {
//           color: "rgba(255, 255, 255, 0.2)",
//         },
//         ticks: {
//           display: false,
//         },
//       },
//       y: {
//         stacked: true,
//         beginAtZero: true,
//         grid: {
//           color: "rgba(255, 255, 255, 0.2)",
//         },
//         ticks: {
//           callback: function (value) {
//             return "Rs " + value;
//           },
//         },
//       },
//     },
//     plugins: {
//       legend: {
//         labels: {
//           color: "white",
//         },
//       },
//     },
//   };

//   return <Bar data={data} options={options} />;
// };

// export default BarChart;

import * as React from "react";
import { BarChart } from "@mui/x-charts/BarChart";
import { axisClasses } from "@mui/x-charts/ChartsAxis";
import { dataset } from "./dataset";

const chartSetting = {
  series: [{ dataKey: "spend" , color: "#1877F2" }],
  height: 300,
  sx: {
    [`& .${axisClasses.directionY} .${axisClasses.label}`]: {
      transform: "translateX(-10px)"
    }
  }
};
const tickValues = ["1/7", "8/7", "15/7", "22/7"];
export default function barchart() {
  return (
    <div style={{ width: "100%" }}>
      <BarChart
        dataset={dataset}
       
        xAxis={[
          {
            scaleType: "band",
            dataKey: "Date",
            tickValues: tickValues
          }
        ]}
        {...chartSetting}
      />
    </div>
  );
}
