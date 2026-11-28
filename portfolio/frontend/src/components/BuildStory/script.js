// ─────────────────────────────────────────────────────────────
//  THE STORY: edit timing and captions here.
//  ms   = how long the scene lasts
//  cam  = camera position (see CAMERAS below)
//  pose = engineer pose: lookup | think | idle | type | sketch | ship
//  pin  = Earth pin state: problem | taken | solved
//  then = optional pose change part-way through a scene: { at: ms, pose }
//  A scene only plays once its file exists in ./scenes/index.js
// ─────────────────────────────────────────────────────────────
// The live address shown when the product ships (scene 7).
export const PRODUCT_URL = "nearme-io.onrender.com";

export const SCENES = [
  { id: "spot",         caption: "I spot a problem",       ms: 2500, cam: "home",  pose: "lookup", pin: "problem" },
  { id: "think",        caption: "I weigh the ways",       ms: 3000, cam: "think", pose: "think",  pin: "problem" },
  { id: "handoff",      caption: "I take it on",           ms: 1500, cam: "home",  pose: "idle",   pin: "taken" },
  { id: "requirements", caption: "I gather requirements",  ms: 3000, cam: "desk",  pose: "type",   pin: "taken" },
  { id: "design",       caption: "I handcraft the design", ms: 4000, cam: "phone", pose: "sketch", pin: "taken" },
  { id: "develop",      caption: "I build it",             ms: 5000, cam: "panel", pose: "type",   pin: "taken" },
  { id: "ship",         caption: "I test and ship",        ms: 5000, cam: "wide",  pose: "type",   pin: "taken", then: { at: 3300, pose: "ship" } },
  { id: "solved",       caption: "Problem solved",         ms: 2000, cam: "home",  pose: "lookup", pin: "solved" },
];

// Camera = the world point shown at the centre of the stage + zoom.
export const CAMERAS = {
  home:  { x: 400,  y: 250, s: 1 },
  think: { x: 370,  y: 235, s: 1.1 },
  desk:  { x: 540,  y: 256, s: 1.25 },
  phone: { x: 1300, y: 250, s: 1 },
  panel: { x: 640,  y: 215, s: 1.5 },
  wide:  { x: 800,  y: 255, s: 0.85 },
};
