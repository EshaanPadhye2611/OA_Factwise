import { useState } from "react";
import PatientCard from "../components/PatientCard";
import { getPatients, savePatients } from "../utils/storage";

export default function Dashboard() {
  const [patients, setPatients] = useState(getPatients());

  const addTemp = (id) => {
    const temp = prompt("Enter temperature (°C):");
    if (!temp) return;

    const updated = patients.map((p) =>
      p.id === id
        ? {
            ...p,
            latestTemp: temp,
            tempTakenToday: true,
            feverFreeDays: temp >= 38 ? 0 : p.feverFreeDays + 1,
          }
        : p
    );

    setPatients(updated);
    savePatients(updated);
  };

  const doctorVisit = (id) => {
    const updated = patients.map((p) =>
      p.id === id
        ? {
            ...p,
            doctorVisited: true,
            visitTime: new Date().toLocaleTimeString(),
          }
        : p
    );

    setPatients(updated);
    savePatients(updated);
  };

  return (
    <div className="dashboard-page">
      <style>{`
        .dashboard-page {
          padding: 1.5rem;
          min-height: 100vh;
          background: radial-gradient(circle at top, #020617, #000);
          color: #e5e7eb;
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 1.5rem;
        }

        .dashboard-header h2 {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 700;
        }

        .summary {
          display: flex;
          gap: 1rem;
        }

        .stat {
          background: rgba(15,23,42,0.85);
          padding: 0.75rem 1rem;
          border-radius: 14px;
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow: 0 10px 30px rgba(0,0,0,0.4);
          min-width: 130px;
        }

        .stat span {
          font-size: 0.75rem;
          color: #9aa4b2;
        }

        .stat strong {
          display: block;
          font-size: 1.25rem;
          color: #fff;
        }

        .patient-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        @media (max-width: 640px) {
          .summary {
            width: 100%;
            justify-content: space-between;
          }
        }
      `}</style>

      {/* HEADER */}
      <div className="dashboard-header">
        <div>
          <h2>🧑‍⚕️ Patient Dashboard</h2>
          <p style={{ fontSize: "0.85rem", color: "#9aa4b2" }}>
            Daily monitoring & treatment workflow
          </p>
        </div>

        <div className="summary">
          <div className="stat">
            <span>Total Patients</span>
            <strong>{patients.length}</strong>
          </div>

          <div className="stat">
            <span>Discharged</span>
            <strong>{patients.filter((p) => p.discharged).length}</strong>
          </div>

          <div className="stat">
            <span>Doctor Visits</span>
            <strong>{patients.filter((p) => p.doctorVisited).length}</strong>
          </div>
        </div>
      </div>

      {/* PATIENT LIST */}
      <div className="patient-list">
        {patients.length === 0 ? (
          <p style={{ color: "#9aa4b2" }}>No patients added yet.</p>
        ) : (
          patients.map((p) => (
            <PatientCard
              key={p.id}
              p={p}
              onTemp={() => addTemp(p.id)}
              onVisit={() => doctorVisit(p.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
