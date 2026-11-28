// Renders a project's `details` object (see projects/_template/writeup.js).
// Sections with no content are skipped, so unfinished projects never show empty blocks.
const Item = ({ item }) =>
  Array.isArray(item) ? (
    <>
      <strong>{item[0]}</strong> {item[1]}
    </>
  ) : (
    item
  );

const paras = (text) => text.split("\n\n").map((p, i) => <p key={i}>{p}</p>);

const hasContent = (s) =>
  Boolean(s.text || s.note || s.list?.length || s.steps?.length || s.chips?.length);

export default function Writeup({ data }) {
  // old plain-text details still work
  if (typeof data === "string") return <div className="wu">{paras(data)}</div>;

  const { summary, sections = [] } = data;
  return (
    <div className="wu">
      {summary && <p className="wu-lead">{summary}</p>}

      {sections.filter(hasContent).map((s) => (
        <section className="wu-sec" key={s.title}>
          <h5 className="wu-title">{s.title}</h5>
          <div className="wu-body">
            {s.text && paras(s.text)}

            {s.list?.length > 0 && (
              <ul className="wu-list">
                {s.list.map((it, i) => (
                  <li key={i}><Item item={it} /></li>
                ))}
              </ul>
            )}

            {s.steps?.length > 0 && (
              <ol className="wu-steps">
                {s.steps.map((it, i) => (
                  <li key={i}><Item item={it} /></li>
                ))}
              </ol>
            )}

            {s.chips?.length > 0 && (
              <>
                {s.chipsLabel && <p className="wu-sub">{s.chipsLabel}</p>}
                <ul className="chips">
                  {s.chips.map((c) => <li className="chip" key={c}>{c}</li>)}
                </ul>
              </>
            )}

            {s.note && <p className="wu-note">{s.note}</p>}
          </div>
        </section>
      ))}
    </div>
  );
}
