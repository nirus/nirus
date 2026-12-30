import type { sequence } from './sequence';

const ink = '#181817';

function Atom({ time }: { time: number }) {
  return (
    <g strokeWidth="1.9" fill="none">
      {[-60, 0, 60].map((angle) => (
        <ellipse key={angle} rx="19" ry="7" transform={`rotate(${angle})`} />
      ))}
      <circle r="4" fill="var(--accent)" stroke="none" />
      <circle
        transform="rotate(-60)"
        cx={19 * Math.cos(time * 4)}
        cy={7 * Math.sin(time * 4)}
        r="3.3"
        fill="var(--accent)"
      />
    </g>
  );
}

function RobotSketch({ time }: { time: number }) {
  return (
    <g transform={`rotate(${7 * Math.sin(time * 4)})`} strokeWidth="2.2">
      <path d="M0-8v-8M-18 2h36M-7 14H7" strokeWidth="4" />
      <circle cy="-17" r="3.5" fill="var(--accent)" />
      <rect x="-16" y="-10" width="32" height="22" rx="6" />
      <rect x="-12" y="-6" width="24" height="14" rx="5" fill={ink} />
      <path d="M-5-1v4M5-1v4" stroke="#fffefa" strokeWidth="3" />
    </g>
  );
}

type Props = Pick<ReturnType<typeof sequence>['athlete'], 'quantum' | 'robotics' | 'clock'>;

export default function WorkoutThought({ quantum, robotics, clock }: Props) {
  const amount = quantum + robotics;
  if (!amount) return null;
  return (
    <g transform={`translate(78 -14) scale(${0.85 + 0.15 * amount})`} opacity={amount}>
      <circle cx="-14" cy="27" r="2" fill={ink} />
      <circle cx="-6" cy="18" r="4" />
      <path
        d="M12 14C-3 10-3-10 10-15Q18-31 38-23Q54-34 71-23Q86-33 105-22
        Q124-30 135-16C154-17 159 9 143 15Q136 30 116 22Q99 32 84 23
        Q67 34 51 24Q35 33 25 22Q16 23 12 14Z"
        strokeWidth="2.2"
      />
      <g transform="translate(29 0)">
        {quantum ? <Atom time={clock} /> : <RobotSketch time={clock} />}
      </g>
      <text
        x="95"
        y="6"
        textAnchor="middle"
        fill={ink}
        stroke="none"
        fontFamily="Arial, sans-serif"
        fontWeight="bold"
        fontSize="18"
      >
        {quantum ? 'Quantum' : 'Robotics'}
      </text>
    </g>
  );
}
