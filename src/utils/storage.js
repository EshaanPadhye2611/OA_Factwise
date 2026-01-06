import { initialPatients } from "../data/patients";

export const getPatients = () => {
  try {
    const raw = localStorage.getItem("patients");
    const parsed = raw ? JSON.parse(raw) : null;
    if (!parsed || !Array.isArray(parsed) || parsed.length === 0) {
      // seed with initial data for new installs
      localStorage.setItem("patients", JSON.stringify(initialPatients));
      return initialPatients;
    }
    return parsed;
  } catch (e) {
    console.error("Failed to read patients, using defaults", e);
    return initialPatients;
  }
};

export const savePatients = (patients) =>
  localStorage.setItem("patients", JSON.stringify(patients));
