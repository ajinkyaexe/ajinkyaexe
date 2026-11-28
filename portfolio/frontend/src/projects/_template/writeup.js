// ─────────────────────────────────────────────────────────────────────────────
//  WRITE-UP TEMPLATE: copy this folder to projects/project5/ (next number) and fill it in.
//  Any section you delete, or leave without content, simply does not show up.
//
//  A section can use any of these fields (they render in this order):
//    title      – small label on the left                     (required)
//    text       – paragraph(s); a blank line starts a new one
//    list       – bullets. Each item is a string, or ["Bold label", "text after it"]
//    steps      – numbered steps. Same item format as list
//    chips      – short tags, with an optional chipsLabel above them
//    note       – a closing line shown under everything else
// ─────────────────────────────────────────────────────────────────────────────
export default {
  summary: "One line that says what the project is.",
  sections: [
    { title: "The problem", text: "Who has this problem, and why it hurts." },
    { title: "The idea", text: "The core insight in a few sentences." },
    { title: "Who it is for", list: ["Audience one", "Audience two"] },
    {
      title: "What it does",
      list: [["Feature name", "What it does for the user."]],
    },
    { title: "How one run works", steps: ["First step.", "Second step."] },
    { title: "The backend", text: "Short intro:", list: [["Part", "Its one job."]], note: "Optional closing line." },
    { title: "The frontend", text: "..." },
    { title: "Deployment", text: "..." },
    { title: "Key decisions and why", steps: [["Decision.", "Reason."]] },
    { title: "Honest limits", list: ["Limit one", "Limit two"] },
    { title: "What’s next", list: ["Next one"] },
  ],
};
