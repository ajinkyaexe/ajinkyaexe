import writeup from "./writeup"
export default {
  name: "DroneScan",
  tagline: "Autonomous area scanning for unmodified commercial drones",
  live: "https://dronescan.onrender.com",
  github: "",
  tech: ["ESP32", "C / Arduino", "FastAPI", "YOLOv8", "ByteTrack", "Leaflet"],
  points: [
    { label: "Hardware", text: "Built an ESP32 driver unit with three PWM-driven servos that physically move the joysticks of a stock drone remote, flying a row-by-row (boustrophedon) scan path coded in C with no drone firmware changes." },
    { label: "Web", text: "Built a FastAPI + SQLite platform where users draw a scan area on a Leaflet map and get a token, which the ESP32 uses to fetch the area size over REST." },
    { label: "AI", text: "Ran YOLOv8m + ByteTrack on the footage, dropped tracks under 1 second as false positives, and converted each object's first-appearance time into an estimated GPS pin on the map." },
  ],
  details: writeup,
};