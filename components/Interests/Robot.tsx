import Assembly, { assembly } from './Assembly';
import { Space, Thrusters } from './Space';
import Sparkle from './Sparkle';
import type { sequence } from './sequence';

const ink = '#181817';
const paper = '#fffefa';
const tread = 25;
const rise = 10;
const top = 76.5;

// The last riser before the summit is followed by a level stretch.
// Both shoes use the same heights as the steps underneath them.
function level(index: number) {
  if (index < -1) return index + 1;
  return Math.max(0, index - 1);
}

function Stairs({ phase, index, base }: { phase: number; index: number; base: number }) {
  const x = -phase * tread;
  const levelNow = level(index) + phase * (level(index + 1) - level(index));
  let outline = `M${x - 3 * tread} ${base + (levelNow - level(index - 3)) * rise}`;
  for (let i = index - 3; i <= index + 3; i++) {
    outline += `h${tread}v${(level(i) - level(i + 1)) * rise}`;
  }
  return (
    <g clipPath="url(#stair-window)">
      <path d={outline + 'V120H-120Z'} fill="url(#stair-shade)" />
      <path d={outline} fill="none" strokeWidth="3" />
    </g>
  );
}

type LegProps = { step: number; hip: number; stance: number; back?: boolean };

function Leg({ step, hip, stance, back = false }: LegProps) {
  const index = Math.floor(step);
  const phase = step - index;
  const swinging = (index + (back ? 1 : 0)) % 2 !== 0;
  const forward = Math.max(0, Math.min(1, (phase - 0.12) / 0.76));
  const footX = tread * (swinging ? -0.5 * Math.cos(Math.PI * forward) : 0.5 - phase);
  const sole = swinging
    ? top + rise * (level(index) - level(index - 1)) * (1 - phase) - 12 * Math.sin(Math.PI * phase)
    : top + rise * (level(index + 1) - level(index)) * phase;
  // Pivot each boot over its tread as the robot turns to face forward.
  const side = back ? -1 : 1;
  const hipX = side * 8 * stance;
  const x = footX - 2 * (1 - stance);
  const y = sole - 7;
  const dy = y - hip;
  const bend = Math.sqrt(Math.max(0, 16 ** 2 / (x * x + dy * dy) - 0.25));
  const kneeX = (x / 2 + dy * bend) * (1 - stance) + side * 10 * stance;
  const kneeY = hip + dy / 2 - x * bend * (1 - stance);
  const boot = `M${-6 - 2.5 * stance} 7V0Q${-6 - 2.5 * stance} -3 -3 -3H2
    Q${10 - 1.5 * stance} -3 ${11 - 2.5 * stance} ${7 - 7 * stance}V7Z`;
  return (
    <g fill={back && stance < 0.5 ? '#aaa9a1' : paper}>
      <path d={`M${hipX} ${hip}L${kneeX} ${kneeY}L${x} ${y}`} fill="none" strokeWidth="7" />
      <circle cx={kneeX} cy={kneeY} r="4" />
      <path transform={`translate(${x} ${y})`} d={boot} />
    </g>
  );
}

// Keep the two curved jaws attached to the wrist. The lower jaw curls
// inward while the other pivots upright, following the lifter's thumb.
function Claw({ angle, signal }: { angle: number; signal: number }) {
  const fold = Math.max(0, (signal - 0.55) / 0.45);
  return (
    <g transform={`translate(3.67 24.25) rotate(${-90 + (90 - angle) * fold})`}>
      <g fill="none" strokeWidth="3.6">
        <path d={`M6 0Q${6 - 2 * fold} ${-9 + 5 * fold} ${-4 + 5 * fold} ${-4 - 8 * fold}`} />
        <path
          d={`M6 0Q6 9 ${-4 - 2 * fold} ${4 - fold}
          q${-3 * fold} ${-6 * fold} ${2 * fold} ${-6 * fold}h${5 * fold}`}
        />
      </g>
      <g opacity={fold}>
        <circle cx="2" r="2.4" fill="var(--accent)" strokeWidth="1.5" />
        <path d="M-10-8l-3-3M-4-13l-1-4M7-12l3-3" stroke="var(--accent)" strokeWidth="2" />
      </g>
    </g>
  );
}

function Arm({ side, angle, signal = 0 }: { side: number; angle: number; signal?: number }) {
  return (
    <g transform={`translate(${side * 13} 50) rotate(${angle})`}>
      <path d="M0 0v13l5 8" strokeWidth="6" />
      <circle r="5" />
      <Claw angle={angle} signal={signal} />
    </g>
  );
}

function CelebrationStars({ progress }: { progress: number }) {
  if (progress === 0 || progress === 1) return null;

  // Stagger the glints on the scene clock so they pause with the robot.
  function twinkle(delay: number) {
    const phase = Math.max(0, Math.min(1, (progress - delay) / 0.76));
    return Math.sin(Math.PI * phase) * (0.8 - 0.2 * Math.cos(6 * Math.PI * phase));
  }

  return (
    <g transform={`translate(0 ${4 - 9 * progress})`}>
      <Sparkle x={-25} y={-24} size={0.78 * twinkle(0.1)} />
      <Sparkle x={19} y={-24} size={twinkle(0)} />
      <Sparkle x={39} y={-11} size={0.72 * twinkle(0.22)} />
    </g>
  );
}

function Speech({ opacity }: { opacity: number }) {
  if (opacity === 0) return null;
  return (
    <g opacity={opacity} transform={`translate(-61 ${5 * (1 - opacity) - 2}) scale(.875)`}>
      <path
        d="M-134-2C-150-4-150-24-135-26
           Q-128-39-111-32Q-98-44-80-34Q-64-44-49-33
           Q-34-41-22-30Q-8-34-5-23Q6-19-2-8
           L10 1L-6-2Q-13 9-29 3Q-41 13-57 5
           Q-72 15-89 5Q-105 13-117 3Q-128 8-134-2Z"
      />
      <text
        x="-72"
        y="-8"
        fontFamily="Arial, sans-serif"
        fontSize="18"
        fontWeight="bold"
        textAnchor="middle"
        fill={ink}
        stroke="none"
      >
        Hey, we won!
      </text>
    </g>
  );
}

export default function Robot({
  step,
  clock,
  flight,
  stairs,
  space,
  visibility,
  engines,
  blink,
  raised,
  smile,
  celebration,
  speech,
  signal,
  look,
  nod,
}: ReturnType<typeof sequence>['robot']) {
  const build = assembly(clock);
  const index = Math.floor(step);
  const phase = step - index;
  // Settle into a two-foot stance over the last half-step. Hold it through
  // the celebration, then lift both feet together for takeoff.
  const landing = Math.max(0, 1 - 2 * Math.abs(step));
  const stance = landing * landing * (3 - 2 * landing);
  const bob = -19 - 2 * Math.sin(phase * Math.PI) ** 2 - 6 * stance;
  const swing = 32 * Math.cos(step * Math.PI) * (1 - stance);
  const hip = 69 + bob;
  return (
    <g>
      <defs>
        <clipPath id="stair-window">
          <rect x="-68" y="35" width="136" height="65" />
        </clipPath>
        <pattern id="stair-shade" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="#ebe9df" stroke="none" />
          <circle cx="2" cy="2" r=".72" fill={ink} stroke="none" />
        </pattern>
      </defs>

      <Assembly pose={build} />
      <g opacity={stairs}>
        <Stairs phase={phase} index={index} base={top} />
      </g>
      <Space amount={space} flight={flight} time={clock} />
      <g
        opacity={visibility}
        transform={`translate(${-151 * flight ** 1.5} ${27 - 49 * flight}) rotate(${-48 * Math.sin(Math.PI * flight)}) scale(${1 - 0.98 * flight}) translate(0 -27)`}
      >
        <Thrusters amount={engines} time={clock} />
        <Leg step={step} hip={hip} stance={stance} back />
        <Leg step={step} hip={hip} stance={stance} />
        <g transform={`translate(0 ${bob + build.torso})`}>
          <Arm side={1} angle={swing - 12 * stance - 110 * raised} />
          <rect x="-7" y="34" width="14" height="14" fill={ink} />
          <rect x="-15" y="43" width="30" height="28" rx="6" />
          <g transform={`translate(${-4 * look} 0)`}>
            <path d="M4 57h6M4 62h6" />
            <circle
              cx="7"
              cy="51"
              r="2.4"
              fill="var(--accent)"
              opacity={build.power}
              stroke="none"
            />
          </g>
          <Arm
            side={-1}
            angle={-swing + 28 * stance + 104 * raised + 79 * signal}
            signal={signal}
          />
        </g>
        <g transform={`translate(${build.headX} ${bob + build.headY})`}>
          <g
            transform={`translate(${-1.5 * stance - 2 * look} ${2.5 * nod}) rotate(${swing / 12 - 11 * nod} 0 40)`}
          >
            <path d="M0 16 -3 7" />
            <circle cx="-3" cy="6" r="3.8" fill="var(--accent)" />
            <rect x="-19" y="15" width="41" height="25" rx="8" />
            <rect
              x={-10 - 3 * stance - 3 * look}
              y={20 + nod}
              width={29 - 5 * look}
              height="15"
              rx="6"
              fill={ink}
            />
            <rect x="-22" y="23" width="6" height="10" rx="2" fill="#d8d6cc" opacity={1 - look} />
            <rect
              x={19 - 6 * look}
              y="23"
              width="6"
              height="10"
              rx="2"
              fill="#d8d6cc"
              opacity={stance}
            />
            <path
              opacity={build.power}
              transform={`translate(${-4 * stance - 6.5 * look} ${nod})`}
              d={
                smile > 0.5
                  ? 'M-4 29q3-6 6 0m5 0q3-6 6 0'
                  : `M0 ${25 + 2.5 * blink}v${5 - 5 * blink}m11 -${5 - 5 * blink}v${5 - 5 * blink}`
              }
              stroke={paper}
              strokeWidth="2.6"
              fill="none"
            />
          </g>
        </g>
      </g>
      <CelebrationStars progress={celebration} />
      <Speech opacity={speech} />
    </g>
  );
}
