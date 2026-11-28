// FastFwd write-up. Format: see projects/_template/writeup.js
export default {
  summary:
    "A room-based, browser-to-browser file and message sharing tool built on WebRTC, where files travel directly between two devices and the server never sees or stores them.",
  sections: [
    {
      title: "The problem",
      text:
        "Sharing a large file between a laptop and a phone usually means a cloud upload, an account login, or a messaging app that compresses the file. Each of these adds a middleman that stores the data and slows things down. For a quick one-off transfer, people don’t want to sign up, wait for an upload, or leave a copy on someone else’s server.",
    },
    {
      title: "The idea",
      text:
        "Make the server a matchmaker, not a courier. The backend only helps two browsers find each other (signaling). Once they are connected, a WebRTC data channel carries every message and file directly from one device to the other. Close the tab and the room is gone, with nothing left behind.",
    },
    {
      title: "Who it is for",
      list: [
        "Students moving lab files and reports between a phone and a laptop",
        "Freelancers sending deliverables without a cloud link",
        "Developers passing builds or archives between machines",
        "Anyone who wants a quick, private, no-account transfer",
      ],
    },
    {
      title: "What it does",
      list: [
        ["Room creation", "One click creates a numbered room. Sharing the room ID is all a second person needs to join."],
        ["Direct transfer", "Chat messages and files go peer-to-peer over a WebRTC data channel, not through the server."],
        ["Large files", "Files are sliced into chunks and sent with backpressure control, so MB-sized files move reliably, including between laptop and phone."],
        ["Live progress", "The receiver sees a percentage while the file arrives, then gets a download button with the filename and size."],
        ["Two-person rooms", "A room holds a maximum of two participants. The backend rejects a third connection."],
        ["No trace", "There are no accounts, no database and no stored files. The room disappears when the tab closes."],
      ],
    },
    {
      title: "How one transfer works",
      steps: [
        "The host clicks create room. The FastAPI backend assigns a room number and the host opens the room page.",
        "The guest enters the room ID. The backend checks that the room exists and has a free slot.",
        "Both browsers connect to the backend over a WebSocket, and the server broadcasts the participant count.",
        "When the second person joins, the host creates a WebRTC offer. The server forwards the offer, the answer and the ICE candidates between the two peers.",
        "The data channel opens and the chat and file controls unlock on both sides.",
        "The sender announces the file (name, size, chunk count), then streams the chunks one by one, pausing whenever the channel’s buffer fills up.",
        "The receiver collects the chunks, shows progress, and assembles them into a file with a download button.",
      ],
    },
    {
      title: "The transfer protocol",
      list: [
        ["Chunk format", "Each binary chunk carries a small header (a magic marker, the file ID and the chunk index) followed by the file bytes, so chunks from different files can be told apart and put back in order."],
        ["Adaptive chunk size", "64 KB chunks on desktop and 32 KB on mobile, because mobile browsers cope better with smaller messages."],
        ["Backpressure", "The sender stops when more than 4 MB is waiting in the channel’s buffer and resumes once it drains. A short pause between chunks (a few milliseconds, longer on mobile) keeps phones from stalling."],
        ["Receiver memory", "The receiver keeps each chunk as a browser Blob and builds the final file only when the last chunk arrives, which avoids large in-memory buffers."],
      ],
    },
    {
      title: "The backend",
      text: "A FastAPI (Python) service on Uvicorn with Jinja2 templates. It is deliberately small:",
      list: [
        ["Room endpoints", "Create a room, check its capacity, and serve the room page."],
        ["WebSocket signaling", "Forwards only the offer, answer and ICE messages to the other peer in the same room and broadcasts the participant count."],
        ["In-memory state", "Rooms live in a Python dictionary and are deleted when the last person leaves. No database and no file handling exist on the server."],
      ],
    },
    {
      title: "The frontend",
      text:
        "Plain HTML, CSS and JavaScript with no framework. It uses a dark, minimal, monospace design with sharp corners that matches the sharp, ephemeral idea of the product. The room page uses the browser’s WebRTC, WebSocket and Blob APIs directly, and the layout adapts to phone screens.",
    },
    {
      title: "Deployment",
      text:
        "The whole service is hosted on Render’s free tier at fastfwdio.onrender.com, running one async Uvicorn worker. Access logging is turned off, so the server keeps no record of who connected.",
    },
    {
      title: "Key decisions and why",
      steps: [
        ["WebRTC data channel instead of server relay.", "Files never touch the server, which gives the privacy guarantee and removes server bandwidth and storage costs."],
        ["Server only for signaling.", "The backend stays tiny and stateless apart from room membership, so a free-tier instance is enough."],
        ["Chunking with backpressure instead of one big send.", "Large files stay reliable, and memory use stays flat on weak devices."],
        ["Smaller chunks and pacing on mobile.", "Phones failed with large messages and fast bursts, so the transfer is tuned per device type."],
        ["Single worker.", "Room state lives in one process, so every signaling message reaches the right peer without shared storage like Redis."],
        ["No accounts or passwords.", "Removing the password step cut the friction. A room is just a number plus a second person."],
      ],
    },
    {
      title: "Honest limits",
      list: [
        "A room holds only two people, and both tabs must stay open and in the foreground. A locked phone or a background tab can be paused or killed by the OS and stop the transfer.",
        "It uses only a public STUN server and no TURN relay, so connections can fail on strict firewalls or symmetric NATs.",
        "The receiver assembles the file in browser memory, so very large files are limited by the device’s RAM.",
        "Room IDs are sequential numbers and there is no password, so anyone who guesses an open room’s ID can join an empty slot.",
        "Room state is in memory, so a server restart drops all active rooms, and the free tier sleeps when idle, which adds a cold start for the first visitor.",
        "WebRTC encrypts the data channel in transit, but the project adds no extra end-to-end layer of its own.",
      ],
    },
    {
      title: "What’s next",
      list: [
        "A TURN fallback for networks where a direct connection fails.",
        "Streaming received files straight to disk to support very large files.",
        "Resume support for interrupted transfers.",
        "Optional room passwords, or longer random room codes.",
      ],
    },
  ],
};
