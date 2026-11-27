import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions,
  ArcElement,
  PointElement,
  LineElement,
  Filler,
} from "chart.js";
import { Bar, Doughnut, Line, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler
);

const months = ["January", "February", "March", "April", "May", "June", "July"];

interface BarChartProps {
  horizontal?: boolean;
  maintainAspectRatio?: boolean;
  data_1: number[];
  data_2: number[];
  title_1: string;
  title_2: string;
  bgColor_1: string;
  bgColor_2: string;
  labels?: string[];
}

export const BarChart = ({
  data_1 = [],
  data_2 = [],
  title_1,
  title_2,
  bgColor_1,
  bgColor_2,
  horizontal = false,
  maintainAspectRatio = true,
  labels = months,
}: BarChartProps) => {
  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio,
    indexAxis: horizontal ? "y" : "x",
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#172033",
        titleFont: { family: "Inter, sans-serif", size: 12, weight: "bold" },
        bodyFont: { family: "Inter, sans-serif", size: 12 },
        padding: 12,
        cornerRadius: 8,
        displayColors: true,
      },
    },

    scales: horizontal
      ? {
          y: {
            grid: { display: false },
            ticks: { color: "#8992a5", font: { size: 11 } },
          },
          x: {
            beginAtZero: true,
            grid: { color: "#eef0f4" },
            border: { display: false },
            ticks: { color: "#8992a5", font: { size: 11 } },
          },
        }
      : {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: { color: "#8992a5", font: { size: 11 } },
          },
          y: {
            beginAtZero: true,
            position: "left",
            grid: { color: "#eef0f4" },
            border: { display: false },
            ticks: {
              color: "#8992a5",
              font: { size: 11 },
              callback: (value) => {
                const formatted = Number(value).toLocaleString();
                return title_1.toLowerCase().includes("revenue")
                  ? `$${formatted}`
                  : formatted;
              },
            },
          },
          y1: {
            beginAtZero: true,
            position: "right",
            grid: { drawOnChartArea: false },
            border: { display: false },
            ticks: { color: "#8992a5", font: { size: 11 } },
          },
        },
  };

  const data: ChartData<"bar", number[], string> = {
    labels,
    datasets: [
      {
        label: title_1,
        data: data_1,
        backgroundColor: bgColor_1,
        borderRadius: 5,
        maxBarThickness: 22,
        categoryPercentage: 0.62,
        barPercentage: 0.82,
        ...(horizontal ? {} : { yAxisID: "y" }),
      },
      {
        label: title_2,
        data: data_2,
        backgroundColor: bgColor_2,
        borderRadius: 5,
        maxBarThickness: 22,
        categoryPercentage: 0.62,
        barPercentage: 0.82,
        ...(horizontal ? {} : { yAxisID: "y1" }),
      },
    ],
  };

  return <Bar options={options} data={data} />;
};

interface DoughnutChartProps {
  labels: string[];
  data: number[];
  backgroundColor: string[];
  cutout?: number | string;
  legends?: boolean;
  offset?: number[];
  maintainAspectRatio?: boolean;
}

export const DoughnutChart = ({
  labels,
  data,
  backgroundColor,
  cutout,
  legends = true,
  offset,
  maintainAspectRatio = true,
}: DoughnutChartProps) => {
  const doughnutData: ChartData<"doughnut", number[], string> = {
    labels,
    datasets: [
      {
        data,
        backgroundColor,
        borderWidth: 0,
        offset,
      },
    ],
  };

  const doughnutOptions: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio,
    plugins: {
      legend: {
        display: legends,
        position: "bottom",
        labels: {
          padding: 20,
          color: "#667085",
          usePointStyle: true,
          pointStyle: "circle",
          font: { family: "Inter, sans-serif", size: 11 },
        },
      },
      tooltip: {
        backgroundColor: "#172033",
        titleFont: { family: "Inter, sans-serif", size: 12, weight: "bold" },
        bodyFont: { family: "Inter, sans-serif", size: 12 },
        padding: 12,
        cornerRadius: 8,
      },
    },
    cutout,
  };

  return <Doughnut data={doughnutData} options={doughnutOptions} />;
};

interface PieChartProps {
  labels: string[];
  data: number[];
  backgroundColor: string[];
  offset?: number[];
  legends?: boolean;
  maintainAspectRatio?: boolean;
}
export const PieChart = ({
  labels,
  data,
  backgroundColor,
  offset,
  legends = true,
  maintainAspectRatio = true,
}: PieChartProps) => {
  const pieChartData: ChartData<"pie", number[], string> = {
    labels,
    datasets: [
      {
        data,
        backgroundColor,
        borderWidth: 1,
        offset,
      },
    ],
  };

  const pieChartOptions: ChartOptions<"pie"> = {
    responsive: true,
    maintainAspectRatio,
    plugins: {
      legend: {
        display: legends,
        position: "bottom",
        labels: {
          padding: 14,
          color: "#667085",
          usePointStyle: true,
          pointStyle: "circle",
          font: { family: "Inter, sans-serif", size: 10 },
        },
      },
      tooltip: {
        backgroundColor: "#172033",
        titleFont: { family: "Inter, sans-serif", size: 12, weight: "bold" },
        bodyFont: { family: "Inter, sans-serif", size: 12 },
        padding: 12,
        cornerRadius: 8,
      },
    },
  };

  return <Pie data={pieChartData} options={pieChartOptions} />;
};

interface LineChartProps {
  data: number[];
  label: string;
  backgroundColor: string;
  borderColor: string;
  labels?: string[];
  maintainAspectRatio?: boolean;
}

export const LineChart = ({
  data,
  label,
  backgroundColor,
  borderColor,
  labels = months,
  maintainAspectRatio = true,
}: LineChartProps) => {
  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#172033",
        titleFont: { family: "Inter, sans-serif", size: 12, weight: "bold" },
        bodyFont: { family: "Inter, sans-serif", size: 12 },
        padding: 12,
        cornerRadius: 8,
      },
    },

    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: "#eef0f4",
        },
        border: { display: false },
        ticks: {
          color: "#8992a5",
          font: { size: 10 },
          callback: (value) => {
            const formatted = Number(value).toLocaleString();
            return label.toLowerCase().includes("revenue") ||
              label.toLowerCase().includes("discount")
              ? `$${formatted}`
              : formatted;
          },
        },
      },
      x: {
        grid: {
          display: false,
        },
        border: { display: false },
        ticks: {
          color: "#8992a5",
          font: { size: 10 },
          maxRotation: 0,
          autoSkip: true,
        },
      },
    },
  };

  const lineChartData: ChartData<"line", number[], string> = {
    labels,
    datasets: [
      {
        fill: true,
        label,
        data,
        backgroundColor,
        borderColor,
        borderWidth: 2,
        pointRadius: 2,
        pointHoverRadius: 4,
        tension: 0.35,
      },
    ],
  };

  return <Line options={options} data={lineChartData} />;
};
