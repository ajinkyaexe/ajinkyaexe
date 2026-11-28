// Drone Scan write-up. Format: see projects/_template/writeup.js
export default {
  summary:
    "A low-cost, non-invasive mechatronic system that retrofits any standard commercial drone to perform autonomous area scanning, AI-based object detection, and real-world geo-mapping without any hardware modification.",
  sections: [
    {
      title: "The problem",
      text:
        "The rapid advancement of drone technology has made them accessible, but true autonomous operation remains locked behind expensive, high-end platforms (like DJI Matrice or ArduPilot) requiring proprietary hardware, custom firmware, and deep technical expertise. For small-scale users, such as farmers monitoring crops, rescue teams searching for missing persons, or local security, these solutions are prohibitively expensive.\n\nFurthermore, there is no unified platform that connects flight autonomy, AI object detection, and geo-mapped results. Users are forced to manually fly drones and piece together disconnected systems to find what they are looking for.",
    },
    {
      title: "The idea",
      text:
        "Instead of hacking into a drone’s internal flight controller, this project introduces a novel mechatronic approach: a physical driver unit that presses the joysticks on a standard remote controller. By keeping the drone entirely stock, this system allows anyone to define a search area on a web map, have the drone automatically scan it row-by-row, and receive a map of exactly where objects (like people or animals) were detected in the real world.",
    },
    {
      title: "Who it is for",
      list: [
        "Farmers monitoring large crop fields",
        "Rescue teams searching for missing persons or animals",
        "Security personnel patrolling defined perimeters",
        "Researchers conducting aerial surveys",
      ],
    },
    {
      title: "What it does",
      list: [
        ["Area definition", "Users draw a custom polygon on an interactive web map. The backend normalizes this into a rectangular scan path and generates a unique access token."],
        ["Autonomous scan", "An ESP32 microcontroller fetches the area dimensions via a REST API, then uses three servo motors to physically actuate the drone’s remote controller joysticks to execute a row-by-row (boustrophedon) scan pattern."],
        ["AI detection", "Users upload the recorded flight footage to the web platform. A pipeline using YOLOv8m and ByteTrack identifies persons and animals, filtering out false positives."],
        ["Geo-mapping", "The system calculates the real-world GPS coordinates of detected objects by correlating their first-appearance timestamp in the video with the drone’s mathematically determinable position along the scan path."],
        ["Visualization", "Results are rendered as interactive pins on the web platform map, providing object details and direct Google Maps navigation links."],
      ],
    },
    {
      title: "How one scan works",
      steps: [
        "The user draws a polygon area on the Drone Scan web map. The FastAPI backend normalizes it to a rectangle and generates a token.",
        "The user enters the token into the ESP32 mechatronic driver unit.",
        "The ESP32 fetches the scan distance via Wi-Fi and executes the row-by-row algorithm, sending PWM signals to three servos.",
        "The servos pull threads attached to the drone’s remote controller joysticks, flying the drone autonomously in headless mode.",
        "The user uploads the drone’s recorded video to the Drone Scan web platform.",
        "The AI pipeline (YOLOv8m + ByteTrack) detects unique objects. The geo-mapping module converts timestamps to GPS coordinates.",
        "The frontend displays the results as clickable pins on a Leaflet.js map.",
      ],
    },
    {
      title: "The hardware & data",
      list: [
        ["The driver unit", "Built around an ESP32 microcontroller, three standard servo motors, and an I2C OLED display for status."],
        ["The drone", "Any standard commercial drone with a dual-joystick remote controller and a camera."],
        ["Geo-mapping math", "Because the drone flies at a constant speed (assumed 1 second of servo actuation = 1 meter of travel) and follows a known path, the system calculates GPS coordinates using only the origin point and the time-speed-distance relationship. No onboard GPS or complex visual odometry is required."],
      ],
    },
    {
      title: "The backend",
      text: "The backend is a FastAPI (Python) service running on Uvicorn, using SQLite and SQLAlchemy. It is split into layers:",
      list: [
        ["Web platform", "Serves the map interface for drawing polygons and generating tokens."],
        ["API server", "Bridges the web app and the ESP32, serving distance parameters via HTTP requests."],
        ["AI pipeline", "Processes uploaded video using YOLOv8m and ByteTrack, outputting a JSON array of object classes and timestamps."],
        ["Geo-mapping module", "Processes the detection array and generates GeoJSON points for the frontend map."],
      ],
    },
    {
      title: "The frontend",
      text:
        "Built with HTML5, CSS3, and JavaScript. The interactive map uses Leaflet.js with OpenStreetMap tiles. Users can easily draw their target polygons, view uploaded video processing status, and interact with the final map showing detected objects with direct navigation links.",
    },
    {
      title: "Deployment",
      text:
        "The complete web platform (FastAPI backend, frontend, and AI processing) is hosted on Render.com’s free tier, using SQLite for lightweight data storage.",
    },
    {
      title: "Key decisions and why",
      steps: [
        ["Mechatronic actuation instead of firmware modification.", "Allows the system to work with any standard commercial drone universally, eliminating the risk of bricking the device and bypassing proprietary SDKs."],
        ["Boustrophedon (lawnmower) scan path.", "Guarantees complete coverage of the target area with minimal overlap and maximum efficiency."],
        ["Timestamp-to-GPS mapping.", "Avoids the massive cost and weight of onboard RTK-GPS or IMU sensors by using the deterministic nature of the scan path to calculate position mathematically."],
        ["YOLOv8m + ByteTrack.", "Provides state-of-the-art, real-time object detection and tracking, ensuring accurate first-appearance timestamps for unique objects."],
        ["Token-based API communication.", "Keeps the hardware (ESP32) completely decoupled from complex mapping logic; it simply asks for a distance and executes."],
      ],
    },
    {
      title: "Honest limits",
      list: [
        "The current scope is limited to rectangular scan areas (polygons are normalized to rectangles).",
        "The system assumes a flat, open outdoor area with sufficient GPS signal at the origin point.",
        "The positional accuracy relies on the assumption that 1 second of servo actuation equals 1 meter of travel in headless flight mode (wind or drone drift can affect this).",
        "The AI pipeline is currently optimized only for detecting persons and animals.",
        "Requires the user to manually upload the video footage after the drone lands.",
      ],
    },
    {
      title: "What’s next",
      list: [
        "Support for arbitrary polygon scanning without normalization.",
        "Multi-drone coordinated scanning.",
        "Expanding AI detection classes to include vehicles and structures.",
        "Real-time video streaming (instead of post-flight upload).",
      ],
    },
  ],
};
