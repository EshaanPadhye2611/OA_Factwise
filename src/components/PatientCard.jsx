export default function PatientCard({ p, onTemp, onVisit }) {
  return (
    <div
      style={{
        background: "linear-gradient(145deg, #0f172a, #020617)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: "16px",
        padding: "1rem 1.25rem",
        margin: "0.75rem 0",
        boxShadow: "0 10px 25px rgba(0,0,0,0.35)",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "0.75rem",
        }}
      >
        <div>
          <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 600 }}>
            {p.name}
          </h3>
          <span style={{ fontSize: "0.85rem", color: "#94a3b8" }}>
            Room {p.room}
          </span>
        </div>

        {/* Oxygen Badge */}
        <div
          style={{
            padding: "0.4rem 0.6rem",
            borderRadius: "10px",
            background:
              p.oxygenLevel >= 95
                ? "rgba(34,197,94,0.15)"
                : "rgba(239,68,68,0.15)",
            color: p.oxygenLevel >= 95 ? "#22c55e" : "#ef4444",
            fontWeight: 600,
            fontSize: "0.85rem",
          }}
        >
          O₂ {p.oxygenLevel ?? "—"}%
        </div>
      </div>

      {/* BODY */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: "1rem",
          alignItems: "center",
        }}
      >
        {/* INFO */}
        <div style={{ fontSize: "0.9rem", color: "#e5e7eb" }}>
          <div>
            🌡 Latest Temp:{" "}
            <strong>{p.latestTemp ?? "—"}°C</strong>
          </div>
          <div>
            🧪 Fever-Free Days:{" "}
            <strong>{p.feverFreeDays}/3</strong>
          </div>
          <div style={{ color: "#94a3b8", marginTop: "0.25rem" }}>
            👨‍⚕️ Doctor:{" "}
            {p.doctorVisited ? (
              <span style={{ color: "#22c55e" }}>
                ✔ Visited at {p.visitTime}
              </span>
            ) : (
              "Pending"
            )}
          </div>
        </div>

        {/* ACTIONS */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {!p.tempTakenToday && (
            <button
              onClick={onTemp}
              style={{
                padding: "0.45rem 0.9rem",
                borderRadius: "10px",
                border: "none",
                background: "linear-gradient(135deg, #4f46e5, #6366f1)",
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              ➕ Add Temp
            </button>
          )}

          {p.tempTakenToday && !p.doctorVisited && (
            <button
              onClick={onVisit}
              style={{
                padding: "0.45rem 0.9rem",
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.15)",
                background: "transparent",
                color: "#e5e7eb",
                cursor: "pointer",
              }}
            >
              👨‍⚕️ Doctor Visit
            </button>
          )}
        </div>
      </div>

      {/* DISCHARGE */}
      {p.feverFreeDays >= 3 && (
        <div
          style={{
            marginTop: "0.75rem",
            padding: "0.4rem 0.75rem",
            background: "rgba(34,197,94,0.15)",
            color: "#22c55e",
            borderRadius: "10px",
            fontWeight: 600,
            fontSize: "0.85rem",
            width: "fit-content",
          }}
        >
          ✅ Discharge Ready
        </div>
      )}
    </div>
  );
}
