import { useState } from "react";
import { getPatients, savePatients } from "../utils/storage";

export default function AddPatient() {
  const [name, setName] = useState("");
  const [virus, setVirus] = useState("");
  const [room, setRoom] = useState("");

  const addPatient = () => {
    if (!name || !virus || !room) {
      alert("Please fill all fields");
      return;
    }

    const patients = getPatients();
    patients.push({
      id: Date.now(),
      name,
      virus,
      room,
      temperatureHistory: [],
      feverFreeDays: 0,
      tempTakenToday: false,
      doctorVisited: false,
      discharged: false,
    });

    savePatients(patients);
    alert("Patient Added Successfully ✅");

    setName("");
    setVirus("");
    setRoom("");
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 70px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "radial-gradient(circle at top, #020617, #000)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "rgba(15,23,42,0.85)",
          backdropFilter: "blur(10px)",
          borderRadius: "18px",
          padding: "1.75rem",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 25px 50px rgba(0,0,0,0.45)",
        }}
      >
        <h2
          style={{
            marginBottom: "1.25rem",
            textAlign: "center",
            fontWeight: 700,
            letterSpacing: "0.3px",
          }}
        >
          🏥 Add New Patient
        </h2>

        {/* INPUTS */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
          <input
            value={name}
            placeholder="Patient Name"
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />

          <input
            value={virus}
            placeholder="Virus Type"
            onChange={(e) => setVirus(e.target.value)}
            style={inputStyle}
          />

          <input
            value={room}
            placeholder="Room Number"
            onChange={(e) => setRoom(e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* BUTTON */}
        <button
          onClick={addPatient}
          style={{
            marginTop: "1.25rem",
            width: "100%",
            padding: "0.75rem",
            borderRadius: "12px",
            border: "none",
            background: "linear-gradient(135deg,#4f46e5,#6366f1)",
            color: "#fff",
            fontSize: "0.95rem",
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 8px 20px rgba(79,70,229,0.45)",
          }}
        >
          ➕ Add Patient
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "0.65rem 0.75rem",
  borderRadius: "10px",
  border: "1px solid rgba(255,255,255,0.1)",
  background: "rgba(2,6,23,0.8)",
  color: "#fff",
  outline: "none",
  fontSize: "0.9rem",
};
