import writeup from "./writeup"
export default {
  name: "FastFwd",
  tagline: "Peer-to-peer file and message sharing with no accounts and no storage",
  live: "https://fastfwdio.onrender.com", // you wrote "fasftfwdio": please verify this URL
  github: "",
  tech: ["WebRTC", "FastAPI", "WebSockets", "JavaScript"],
  points: [
    { label: "Transfer", text: "Built browser-to-browser sharing on WebRTC data channels, with chunked sending and backpressure pacing so large files move reliably between laptop and mobile." },
    { label: "Backend", text: "FastAPI + WebSocket service used only for room creation and signaling (offer/answer/ICE); files and messages never touch the server." },
    { label: "Frontend", text: "Dark, responsive room UI in plain JavaScript, deployed live on Render." },
  ],
  details: writeup,
};