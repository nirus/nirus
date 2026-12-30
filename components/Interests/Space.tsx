import Sparkle from './Sparkle';

const stars = [
  [-166, 12],
  [-143, 26],
  [-127, 49],
  [-105, 5],
  [-71, -31],
  [-49, 37],
  [2, -25],
  [43, 22],
  [78, -18],
  [119, 53],
  [97, 16],
];

function Galaxy({ time, flight }: { time: number; flight: number }) {
  const arrival = Math.max(0, (flight - 0.89) / 0.11);
  return (
    <g transform="translate(-151 -22)">
      <g transform="rotate(-18) scale(1 .47)">
        <g transform={`rotate(${-time * 27})`} fill="none" strokeWidth="3.8">
          {[0, 180].map((angle) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path d="M1 1C-7-13 18-17 23-2C30 19 1 36-26 20" />
              <path d="M27-7C23-27-4-34-24-25" strokeWidth="2.4" strokeDasharray="1 6" />
              <circle cx="34" cy="5" r="2" fill="#181817" stroke="none" />
            </g>
          ))}
        </g>
      </g>
      <circle r="5" fill="var(--accent)" strokeWidth="2" />
      <Sparkle x={0} y={0} size={1.42 * arrival} />
    </g>
  );
}

export function Space({ amount, flight, time }: { amount: number; flight: number; time: number }) {
  if (!amount) return null;
  return (
    <g opacity={amount}>
      {stars.map(([x, y], i) => (
        <g key={x} transform={`translate(${x + 24 * flight} ${y + 15 * flight})`}>
          {i % 3 === 0 ? (
            <circle r="1.6" fill="#181817" stroke="none" />
          ) : (
            <Sparkle x={0} y={0} size={0.49 + 0.24 * Math.sin(time * 5 + i)} />
          )}
        </g>
      ))}
      <g transform={`translate(${56 + 26 * flight} ${-9 + 19 * flight}) rotate(-24)`}>
        <circle r="18" />
        <path d="M-16-7q13 6 32 0M-13 12q11 4 25 0" fill="none" strokeWidth="1.7" />
        <path
          d="M-18-5C-62 3 2 17 30 4Q39-1 18-5L18 0Q-1 6-18 0Z"
          fill="var(--accent)"
          strokeWidth="2"
        />
      </g>
      <Galaxy time={time} flight={flight} />
    </g>
  );
}

export function Thrusters({ amount, time }: { amount: number; time: number }) {
  if (!amount) return null;
  return (
    <g>
      {[-1, 1].map((side) => (
        <g
          key={side}
          transform={`translate(${side * 12.5} 77) scale(1 ${amount * (1 + 0.16 * Math.sin(32 * time + side))})`}
        >
          <path d="M-6 0Q-8 9 0 23Q8 9 6 0Z" fill="var(--accent)" strokeWidth="2" />
          <path d="M-2 2L0 13L2 2Z" stroke="none" />
        </g>
      ))}
    </g>
  );
}
