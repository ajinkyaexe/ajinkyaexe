import writeup from "./writeup"
export default {
  name: "PDF → Audiobook",
  tagline: "Turns any PDF into narrated audio",
  live: "",
  github: "",
  tech: ["Python", "VITS (Rasa) TTS", "PDF text extraction"],
  points: [
    { label: "Pipeline", text: "Built an end-to-end Python tool that extracts text from a user's PDF and splits it with custom chunking logic, so long documents can be processed in model-sized pieces." },
    { label: "Speech", text: "Synthesizes each chunk with a VITS (Rasa) TTS model to produce the final audiobook." },
  ],
  details: writeup,
};