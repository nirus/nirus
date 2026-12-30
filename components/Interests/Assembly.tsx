import { ease } from './sequence';
import Sparkle from './Sparkle';

const ink = '#181817';

// The gripper fits the chassis onto the legs, then collects the head from
// the cradle. Each part follows the wrist until it seats on its mount.
export function assembly(time: number) {
  const seat = ease((time + 0.2) / 1.07);
  const collect = ease((time - 1.14) / 0.88);
  const attach = ease((time - 2.26) / 1.14);
  const retract = ease((time - 3.64) / 0.82);
  const torso = -24 * (1 - seat);
  const headX = -68 * (1 - attach);
  const headY = 32 * (1 - attach) - 17 * Math.sin(Math.PI * attach);
  const x = -68 * collect * (1 - attach) - 66 * retract;
  const y =
    -8 +
    torso +
    13 * collect -
    18 * Math.sin(Math.PI * collect) -
    32 * attach -
    17 * Math.sin(Math.PI * attach) +
    10 * retract;
  const spread = 9 + 20 * ease((time - 0.88) / 0.26) - 6 * ease((time - 2) / 0.23) + 11 * retract;
  return {
    x,
    y,
    spread,
    torso,
    headX,
    headY,
    visible: ease((time + 0.79) / 0.52) - ease((time - 3.85) / 0.62),
    power: ease((time - 3.42) / 0.22),
    spark: Math.sin(Math.PI * ease((time - 3.4) / 0.65)),
  };
}

export default function Assembly({ pose }: { pose: ReturnType<typeof assembly> }) {
  const { x, y, spread, visible, spark } = pose;
  if (!visible) return null;
  const dx = x + 122;
  const dy = y - 62;
  const bend = Math.sqrt(Math.max(0, 79 ** 2 / (dx * dx + dy * dy) - 0.25));
  const elbowX = -122 + dx / 2 + dy * bend;
  const elbowY = 62 + dy / 2 - dx * bend;
  const links = `M-122 62L${elbowX} ${elbowY}L${x} ${y}`;
  return (
    <g opacity={visible}>
      <path d="M-145 99v-9h46v9ZM-138 90l7-29h18l7 29Z" fill="#d8d6cc" />
      <path d="M-129 80h14m-12-6h10" />
      <path d="M-92 47h48v6h-48ZM-79 53v45h19V53Z" />
      <path d={links} fill="none" strokeWidth="17" />
      <path d={links} fill="none" stroke="#fffefa" strokeWidth="12" />
      <circle cx="-122" cy="62" r="11" />
      <circle cx="-122" cy="62" r="4" fill={ink} />
      <circle cx={elbowX} cy={elbowY} r="11" />
      <circle cx={elbowX} cy={elbowY} r="4.5" fill="var(--accent)" />
      <g transform={`translate(${x} ${y})`}>
        <path d={`M${-spread} 26V13L-4 0H4L${spread} 13V26`} strokeWidth="4" fill="none" />
        <circle r="7" />
        <circle r="2" fill={ink} />
      </g>
      {spark > 0 && (
        <>
          <Sparkle x={34} y={-9} size={spark} />
          <Sparkle x={43} y={7} size={spark * 0.65} />
        </>
      )}
    </g>
  );
}
