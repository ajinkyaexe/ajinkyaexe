// New project: copy this folder to projects/project5/ (any number, in order) and edit.
// Folders named project1, project2, ... are picked up automatically. This one is ignored.
import writeup from "./writeup";

export default {
  name: "Project name",
  tagline: "One-line description",
  live: "",    // https://... leave empty if there is no web version (a cover image is shown instead)
  github: "",  // repo URL, or empty to hide the button
  tech: ["Tech one", "Tech two"],
  points: [
    { label: "Label", text: "Short highlight shown on the card." },
  ],
  details: writeup, // the full write-up (opens with “Detailed write-up”)
};
