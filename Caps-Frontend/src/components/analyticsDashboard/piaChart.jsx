// // PieChart.jsx
// import React from 'react';
// import { Pie } from 'react-chartjs-2';
// import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

// ChartJS.register(ArcElement, Tooltip, Legend);

// const PieChart = () => {
//   const data = {
//     labels: ['Red', 'Blue', 'Yellow'],
//     datasets: [
//       {
//         data: [300, 50, 100],
//         backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
//       },
//     ],
//   };

//   const options = {
//     responsive: true,
//     maintainAspectRatio: false,
//     aspectRatio: 1, // Controls the aspect ratio of the chart
//     plugins: {
//       legend: {
//         position: 'top',
//       },
//       tooltip: {
//         callbacks: {
//           label: function(tooltipItem) {
//             return tooltipItem.label + ': ' + tooltipItem.raw.toFixed(2);
//           }
//         }
//       }
//     }
//   };

//   return (
//     <div style={{ width: '200px', height: '200px' }}>
//       <h2>Pie Chart Example</h2>
//       <Pie data={data} options={options} />
//     </div>
//   );
// };

// export default PieChart;
import { useTheme } from "next-themes";
import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
const PieChart = ({ current, limit }) => {
  const { theme } = useTheme();
  const percentage = (current / limit) * 100;

  return (
    <div style={styles.chartContainer}>
      <CircularProgressbar
        value={percentage}
        text={`${Math.round(percentage)}%`}
        styles={buildStyles({
          pathColor: "#32cd32",
          textColor: (theme === "dark") ? "#FFFFFF" : "#000000",
          trailColor: (theme === "dark") ? "#FFFFFF14" : "#b0b0b0",
          backgroundColor: "#1d1d1d",
          textSize: "16px",
        })}
      />
    </div>
  );
};

const styles = {
  chartContainer: {
    width: "127px",
    height: "127px",
  },

  //   chartContainer: {
  //     position: "relative",
  //     display: "flex",
  //     alignItems: "center",
  //     justifyContent: "center",
  //   },
};

export default PieChart;
