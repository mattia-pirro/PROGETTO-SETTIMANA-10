import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
);

const MyPrevisionChart = ({ previsioni }) => {
  const timezone = previsioni.city.timezone;

  const labels = previsioni.list.map((item) =>
    new Date((item.dt + timezone) * 1000).toLocaleString("it-IT", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
    }),
  );
  const temperature = previsioni.list.map((item) => item.main.temp);

  const data = {
    labels: labels,
    datasets: [
      {
        label: "Temperatura",
        data: temperature,
        borderColor: "#06BCC1",
        backgroundColor: "rgba(6, 188, 193, 0.3)",
        fill: true,
        tension: 0.4,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    scales: {
      x: { ticks: { maxTicksLimit: 6 } },
      y: { ticks: { callback: (value) => value + "°" } },
    },
  };

  return (
    <div
      className="p-4 rounded-4 mt-3 fw-bold"
      style={{ backgroundColor: "#FCEBDD", color: "#1e2a4a" }}
    >
      <p className="fs-5 mb-3">Temperature dei prossimi giorni</p>
      <div style={{ height: "300px" }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default MyPrevisionChart;
