// src/data/routeData.js
// Delhi -> Jammu -> Srinagar road route (approx. NH44 corridor).
// `routeLine` is built from the stops below, so it follows the corridor
// but cuts corners between towns. For an exact road line, replace it with
// geometry fetched once from OSRM / OpenRouteService (see README note).

export const stops = [
  { name: "New Delhi", pos: [28.6139, 77.209], note: "Start. NH44 north via Panipat.", type: "city" },
  { name: "Panipat", pos: [29.3909, 76.9635], note: "Haryana. Good first rest stop.", type: "stop" },
  { name: "Ambala", pos: [30.3782, 76.7767], note: "Major junction, Punjab border nearby.", type: "stop" },
  { name: "Ludhiana", pos: [30.901, 75.8573], note: "Punjab's largest city. Food and fuel.", type: "stop" },
  { name: "Jalandhar", pos: [31.326, 75.5762], note: "Last big city before Pathankot.", type: "stop" },
  { name: "Pathankot", pos: [32.2643, 75.6421], note: "Gateway to J&K. Check road and weather updates.", type: "stop" },
  { name: "Jammu", pos: [32.7266, 74.857], note: "Winter capital. Railhead and airport.", type: "city" },
  { name: "Katra", pos: [32.9916, 74.9455], note: "Base for Vaishno Devi. Vande Bharat to Katra.", type: "city" },
  { name: "Udhampur", pos: [32.916, 75.1416], note: "Army and rail hub on the highway.", type: "stop" },
  { name: "Chenani-Nashri Tunnel", pos: [33.03, 75.31], note: "Long road tunnel that avoids Patnitop.", type: "landmark" },
  { name: "Ramban", pos: [33.242, 75.24], note: "Landslide-prone stretch. Check status before travel.", type: "stop" },
  { name: "Banihal", pos: [33.4333, 75.1944], note: "Jawahar Tunnel / Banihal Qazigund tunnel.", type: "landmark" },
  { name: "Qazigund", pos: [33.587, 75.163], note: "Entry to the Kashmir Valley.", type: "stop" },
  { name: "Anantnag", pos: [33.7311, 75.1487], note: "Gateway to Pahalgam.", type: "stop" },
  { name: "Awantipora", pos: [33.921, 75.015], note: "Ruins of Awantipora temples.", type: "stop" },
  { name: "Srinagar", pos: [34.0837, 74.7973], note: "Destination. Dal Lake, Mughal gardens.", type: "city" },
];

export const routeLine = stops.map((s) => s.pos);

export const stopColors = {
  city: "#e11d48",
  landmark: "#f59e0b",
  stop: "#2563eb",
};
