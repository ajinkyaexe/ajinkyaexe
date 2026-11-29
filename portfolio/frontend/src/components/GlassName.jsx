// The name, letter by letter. Each letter "breaks" (a wedge of it drops out), then
// refills with a blue shine. The wave moves through the name; the pattern repeats.
// All motion is CSS (see .gn in hero.css). Tune: the 6s loop and 0.31s step there / below.
const BITES = ["t", "l", "b", "r", "tl", "br", "lr", "tb"];
const ORDER = [0, 3, 6, 1, 5, 2, 7, 4]; // which wedge each letter loses, in turn
const STEP = 0.31;                      // seconds between neighbouring letters

export default function GlassName({ text = "Ajinkya" }) {
  let n = 0;
  const words = text.split(" ");
  return (
    <span aria-hidden="true">
      {words.map((word, w) => (
        <span key={w}>
          <span className="gn-word">
            {[...word].map((ch, i) => {
              const k = n++;
              return (
                <span
                  key={i}
                  className={`gn b-${BITES[ORDER[k % ORDER.length]]}`}
                  style={{ "--d": `${(k * STEP).toFixed(2)}s` }}
                >
                  {ch}
                </span>
              );
            })}
          </span>
          {w < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
