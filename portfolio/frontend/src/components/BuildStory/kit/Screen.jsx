// Floating laptop window (styled like the Work preview frame).
// Children are drawn in world coordinates by the scene.
// animate=false -> the window is already open (no pop), e.g. between consecutive laptop scenes.
import Pop from "./Pop";
import { SCREEN as S, LID } from "./geo";

export default function Screen({ title, animate = true }) {
  const body = (
    <>
      <path d={`M${LID.x + 90} ${LID.y} L${LID.x + LID.w} ${LID.y} L${S.x + S.w * 0.7} ${S.y + S.h} L${S.x} ${S.y + S.h} Z`} className="f-accent" opacity=".06" />
      <rect x={S.x} y={S.y} width={S.w} height={S.h} rx="14" className="f-bg s-line" strokeWidth="1.5" />
      <path d={`M${S.x} ${S.y + 26} H${S.x + S.w}`} className="n s-line" strokeWidth="1" />
      {[0, 1, 2].map((n) => (
        <circle key={n} cx={S.x + 16 + n * 11} cy={S.y + 13} r="3" className="f-muted" opacity=".5" />
      ))}
      <text x={S.x + 54} y={S.y + 16.5} fontSize="9" letterSpacing="1.4" className="f-muted">{title}</text>
    </>
  );
  return animate ? <Pop at={[S.x + S.w / 2, S.y + S.h / 2]} d={0.15}>{body}</Pop> : <g>{body}</g>;
}
