import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  RadialLinearScale,
  Tooltip,
  Legend,
  Title,
} from "chart.js";
import { Line, Bar, Doughnut, PolarArea, Radar, Pie } from "react-chartjs-2";
import { getPatients } from "../utils/storage";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  RadialLinearScale,
  Tooltip,
  Legend,
  Title
);

function buildCharts(patients) {
  const labels7 = Array.from({ length: 7 }, (_, i) => `Day ${i + 1}`);

  const avgTemp =
    patients.reduce((s, p) => s + (p.latestTemp || 36), 0) /
    Math.max(1, patients.length);

  const ageGroups = { "0-29": 0, "30-49": 0, "50+": 0 };
  patients.forEach((p) => {
    if (p.age < 30) ageGroups["0-29"]++;
    else if (p.age < 50) ageGroups["30-49"]++;
    else ageGroups["50+"]++;
  });

  const status = { Active: 0, Discharged: 0, Deceased: 0 };
  patients.forEach((p) => {
    if (p.deceased) status.Deceased++;
    else if (p.discharged) status.Discharged++;
    else status.Active++;
  });

  const virusCounts = {};
  patients.forEach(
    (p) => (virusCounts[p.virus] = (virusCounts[p.virus] || 0) + 1)
  );

  return {
    line: {
      labels: labels7,
      datasets: [
        {
          label: "Avg Temperature °C",
          data: labels7.map(() => avgTemp),
          borderColor: "#4f46e5",
          backgroundColor: "rgba(79,70,229,0.15)",
          tension: 0.4,
        },
      ],
    },
    bar: {
      labels: Object.keys(ageGroups),
      datasets: [
        {
          label: "Patients",
          data: Object.values(ageGroups),
          backgroundColor: ["#60a5fa", "#34d399", "#fbbf24"],
        },
      ],
    },
    doughnut: {
      labels: Object.keys(status),
      datasets: [
        {
          data: Object.values(status),
          backgroundColor: ["#60a5fa", "#34d399", "#ef4444"],
        },
      ],
    },
    polar: {
      labels: Object.keys(virusCounts),
      datasets: [
        {
          data: Object.values(virusCounts),
          backgroundColor: ["#a78bfa", "#22d3ee", "#fb7185", "#facc15"],
        },
      ],
    },
    radar: {
      labels: ["Avg Fever-Free Days", "Avg Oxygen"],
      datasets: [
        {
          data: [
            patients.reduce((s, p) => s + (p.feverFreeDays || 0), 0) /
              Math.max(1, patients.length),
            patients.reduce((s, p) => s + (p.oxygenLevel || 95), 0) /
              Math.max(1, patients.length),
          ],
          backgroundColor: "rgba(52,211,153,0.2)",
          borderColor: "#34d399",
        },
      ],
    },
    pie: {
      labels: ["Male", "Female", "Other"],
      datasets: [
        {
          data: [4, 3, 1],
          backgroundColor: ["#60a5fa", "#f472b6", "#a78bfa"],
        },
      ],
    },
  };
}

export default function Analytics() {
  const patients = getPatients();
  const charts = buildCharts(patients);

  return (
    <div className="analytics-page">
      <style>{`
        .analytics-page {
          padding: 1.5rem;
          min-height: 100vh;
          background: radial-gradient(circle at top, #020617, #000);
          color: #e5e7eb;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .stats {
          display: flex;
          gap: 1rem;
        }

        .stat {
          background: rgba(15,23,42,0.85);
          padding: 0.75rem 1rem;
          border-radius: 14px;
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow: 0 10px 30px rgba(0,0,0,0.4);
        }

        .stat span {
          font-size: 0.75rem;
          color: #9aa4b2;
        }

        .stat strong {
          display: block;
          font-size: 1.25rem;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1.25rem;
        }

        .card {
          background: rgba(15,23,42,0.85);
          padding: 1rem;
          border-radius: 18px;
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow: 0 20px 45px rgba(0,0,0,0.6);
          transition: transform 0.2s ease;
        }

        .card:hover {
          transform: translateY(-4px);
        }

        .wide {
          grid-column: span 2;
        }

        @media (max-width: 900px) {
          .wide {
            grid-column: span 1;
          }
        }

        .card h4 {
          margin: 0 0 0.75rem;
          text-align: center;
        }

        canvas {
          max-height: 260px !important;
        }
      `}</style>

      <div className="header">
        <div>
          <h2>📊 Quarantine Center Analytics</h2>
          <p style={{ color: "#9aa4b2", fontSize: "0.85rem" }}>
            Treatment efficiency & performance overview
          </p>
        </div>

        <div className="stats">
          <div className="stat">
            <span>Total Patients</span>
            <strong>{patients.length}</strong>
          </div>
          <div className="stat">
            <span>Expected Success</span>
            <strong>85%</strong>
          </div>
        </div>
      </div>

      <div className="grid">
        <div className="card wide">
          <h4>Temperature Trend</h4>
          <Line data={charts.line} />
        </div>

        <div className="card">
          <h4>Age Groups</h4>
          <Bar data={charts.bar} />
        </div>

        <div className="card">
          <h4>Status Distribution</h4>
          <Doughnut data={charts.doughnut} />
        </div>

        <div className="card">
          <h4>Virus Types</h4>
          <PolarArea data={charts.polar} />
        </div>

        <div className="card">
          <h4>Average Metrics</h4>
          <Radar data={charts.radar} />
        </div>

        <div className="card">
          <h4>Gender Split</h4>
          <Pie data={charts.pie} />
        </div>
      </div>
    </div>
  );
}
