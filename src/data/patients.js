const virusTypes = ["Alpha", "Beta", "Delta", "Omicron"];
const genders = ["Male", "Female", "Other"];

function rand(arr, i) {
  return arr[i % arr.length];
}

export const initialPatients = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: `Patient ${i + 1}`,
  room: 100 + i + 1,
  virus: rand(virusTypes, i),
  gender: rand(genders, i + 1),
  age: 20 + ((i * 7) % 50),
  latestTemp: +(36 + ((i * 3) % 5) + (i % 2 ? 0.2 : 0)).toFixed(1),
  tempTakenToday: i % 3 === 0 ? true : false,
  doctorVisited: i % 5 === 0,
  visitTime: i % 5 === 0 ? new Date().toLocaleTimeString() : null,
  feverFreeDays: (i % 4),
  discharged: i % 11 === 0,
  deceased: false,
  oxygenLevel: 90 + (i % 11),
  symptoms: [
    ...(i % 2 ? ["cough"] : []),
    ...(i % 3 ? ["fever"] : []),
    ...(i % 4 ? ["fatigue"] : [])
  ],
  admissionDate: new Date(Date.now() - (i * 86400000)).toISOString().slice(0, 10)
}));
