import type { sequence } from './sequence';

const ink = '#181817';

function NeuralNetwork({ time }: { time: number }) {
  const pulse = (Math.sin(time * 5) + 1) / 2;
  return (
    <g strokeWidth="2">
      <path d="M-15-9L0 0L-15 9M-15-9L0-13L15 0L0 13L-15 9M0 0H15" fill="none" />
      {[
        [-15, -9],
        [-15, 9],
        [0, -13],
        [0, 0],
        [0, 13],
        [15, 0],
      ].map(([x, y]) => (
        <circle
          key={x + ',' + y}
          cx={x}
          cy={y}
          r={x === 15 ? 4 + pulse : 3.6}
          fill={x === 15 ? 'var(--accent)' : '#fffefa'}
        />
      ))}
      <circle cx={15 * pulse} r="2.6" stroke="none" fill="var(--accent)" />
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

type Props = Pick<ReturnType<typeof sequence>['athlete'], 'ai' | 'robotics' | 'clock'>;

export default function WorkoutThought({ ai, robotics, clock }: Props) {
  const amount = ai + robotics;
  if (!amount) return null;
  const side = ai ? 1 : -1;
  return (
    <g transform={`translate(${side * 101} -15) scale(${0.75 + 0.12 * amount})`} opacity={amount}>
      <circle cx={-50 * side} cy="36" r="2" fill={ink} />
      <circle cx={-43 * side} cy="28" r="3.5" />
      <path
        d="M-39 16Q-56 4-44-11Q-45-28-28-29Q-17-44 0-35Q18-44 28-29
        Q48-28 44-10Q57 6 41 17Q39 34 21 32Q8 42-4 34Q-24 43-31 31Q-43 29-39 16Z"
        strokeWidth="2.2"
      />
      <g transform="translate(0 -11)">
        {ai ? <NeuralNetwork time={clock} /> : <RobotSketch time={clock} />}
      </g>
      <text
        y="23"
        textAnchor="middle"
        fill={ink}
        stroke="none"
        fontFamily="Arial, sans-serif"
        fontWeight="bold"
        fontSize={ai ? 20 : 16}
      >
        {ai ? 'AI' : 'Robotics'}
      </text>
    </g>
  );
}
