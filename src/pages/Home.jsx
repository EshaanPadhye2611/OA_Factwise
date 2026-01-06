import { getPatients } from "../utils/storage";

export default function Home() {
  const patients = getPatients();

  const total = patients.length;
  const capacity = 74;

  const pendingTemp = patients.filter((p) => !p.tempTakenToday).length;
  const pendingVisit = patients.filter(
    (p) => p.tempTakenToday && !p.doctorVisited
  ).length;
  const dischargeReady = patients.filter((p) => p.feverFreeDays >= 3).length;

  const occupancyPercent = Math.round((total / capacity) * 100);

  return (
    <div className="home-page">
      <style>{`
        .home-page {
          padding: 1.75rem;
          min-height: 100vh;
          background: radial-gradient(circle at top, #020617, #000);
          color: #e5e7eb;
        }

        .home-header h1 {
          margin: 0;
          font-size: 1.75rem;
          font-weight: 800;
        }

        .home-header p {
          margin-top: 0.25rem;
          color: #9aa4b2;
          font-size: 0.9rem;
        }

        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.25rem;
          margin-top: 1.5rem;
        }

        .kpi-card {
          background: rgba(15,23,42,0.85);
          backdrop-filter: blur(10px);
          padding: 1.1rem 1.2rem;
          border-radius: 18px;
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow: 0 18px 45px rgba(0,0,0,0.55);
        }

        .kpi-card span {
          font-size: 0.75rem;
          color: #9aa4b2;
        }

        .kpi-card strong {
          display: block;
          font-size: 1.6rem;
          margin-top: 0.3rem;
        }

        .progress-wrap {
          margin-top: 1.75rem;
          background: rgba(15,23,42,0.8);
          border-radius: 14px;
          padding: 1rem;
          border: 1px solid rgba(255,255,255,0.08);
        }

        .progress-bar {
          height: 12px;
          background: #020617;
          border-radius: 999px;
          overflow: hidden;
          margin-top: 0.5rem;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg,#4f46e5,#22d3ee);
          width: ${occupancyPercent}%;
          transition: width 0.4s ease;
        }

        .alerts {
          margin-top: 1.75rem;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 1rem;
        }

        .alert {
          padding: 0.85rem 1rem;
          border-radius: 14px;
          font-size: 0.9rem;
          border: 1px solid rgba(255,255,255,0.08);
        }

        .alert.warn {
          background: rgba(251,191,36,0.15);
          color: #fde68a;
        }

        .alert.danger {
          background: rgba(239,68,68,0.15);
          color: #fecaca;
        }

        .alert.success {
          background: rgba(52,211,153,0.15);
          color: #bbf7d0;
        }
      `}</style>

      {/* HEADER */}
      <div className="home-header">
        <h1>🏥 Quarantine Facility Overview</h1>
        <p>Live operational snapshot of the treatment center</p>
      </div>

      {/* KPI CARDS */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <span>Total Patients</span>
          <strong>{total}</strong>
        </div>

        <div className="kpi-card">
          <span>Discharge Ready</span>
          <strong>{dischargeReady}</strong>
        </div>

        <div className="kpi-card">
          <span>Pending Temperatures</span>
          <strong>{pendingTemp}</strong>
        </div>

        <div className="kpi-card">
          <span>Pending Doctor Visits</span>
          <strong>{pendingVisit}</strong>
        </div>
      </div>

      {/* OCCUPANCY */}
      <div className="progress-wrap">
        <span style={{ fontSize: "0.85rem", color: "#9aa4b2" }}>
          Occupancy: {total}/{capacity} ({occupancyPercent}%)
        </span>
        <div className="progress-bar">
          <div className="progress-fill" />
        </div>
      </div>

      {/* ALERTS */}
      <div className="alerts">
        {pendingTemp > 0 && (
          <div className="alert danger">
            🌡️ {pendingTemp} patients missing today’s temperature readings
          </div>
        )}

        {pendingVisit > 0 && (
          <div className="alert warn">
            👨‍⚕️ {pendingVisit} patients awaiting doctor review
          </div>
        )}

        {dischargeReady > 0 && (
          <div className="alert success">
            ✅ {dischargeReady} patients eligible for discharge today
          </div>
        )}
      </div>
    </div>
  );
}
