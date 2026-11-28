// PDF → Audiobook write-up. Sections without content are left out on purpose;
// add them back here whenever you have the details (see projects/_template/writeup.js).
export default {
  summary: "Turns any PDF into narrated audio.",
  sections: [
    {
      title: "What it does",
      list: [
        ["Text extraction", "Extracts the text from a user’s PDF."],
        ["Chunking", "Splits the text with custom chunking logic, so long documents can be processed in model-sized pieces."],
        ["Speech synthesis", "Synthesizes each chunk with a VITS (Rasa) TTS model to produce the final audiobook."],
      ],
    },
    {
      title: "How one run works",
      steps: [
        "The user provides a PDF.",
        "The tool extracts the text from it.",
        "Custom chunking logic splits the text into pieces.",
        "Each chunk is synthesized with the VITS (Rasa) TTS model.",
        "The output is the final audiobook.",
      ],
    },
    {
      title: "Key decisions and why",
      steps: [
        ["Custom chunking logic.", "Long documents can be processed in model-sized pieces."],
      ],
    },
  ],
};
