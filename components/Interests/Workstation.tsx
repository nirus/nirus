const ink = '#181817';
const paper = '#fffefa';

function ramp(time: number, start: number, end: number) {
  const t = Math.max(0, Math.min(1, (time - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

// A two-link pick-and-place arm carries a chip from the tray to the board.
// Solve the elbow from the gripper so both metal links stay the same length.
function AssemblyArm({ time }: { time: number }) {
  const across = ramp(time, 1.05, 2.23);
  const closed = ramp(time, 0.48, 0.7) - ramp(time, 2.62, 2.86);
  const lift =
    23 * (1 - ramp(time, -0.1, 0.5)) +
    35 * (ramp(time, 0.72, 1.3) - ramp(time, 2, 2.6)) +
    27 * ramp(time, 2.9, 3.54);
  const x = -86 + 40 * across;
  const y = 31 - lift;
  const dx = x + 119;
  const dy = y - 44;
  const bend = Math.sqrt(46 ** 2 / (dx * dx + dy * dy) - 0.25);
  const elbowX = -119 + dx / 2 + dy * bend;
  const elbowY = 44 + dy / 2 - dx * bend;
  const carried = time >= 0.7 && time < 2.62;
  const on = time > 2.78;
  return (
    <g>
      <path d="M-132 61v-6l6-12h14l6 12v6Z" fill="#cccac3" />
      <path d="M-132 55h26" />
      <path d="M-99 61v-7h26v7" fill={ink} />
      <rect x="-68" y="52" width="44" height="9" rx="2" />
      <path d="M-64 56h5m5 0h4m6 0h4m6 0h6" strokeWidth="2" />
      <circle cx="-29" cy="47" r="4" fill={on ? 'var(--accent)' : paper} />
      {on && <path d="M-29 37v-5m6 8 4-4m-16 4-4-4" stroke="var(--accent)" />}
      <g transform={`translate(${x} ${carried ? y + 16 : 47})`}>
        <path d="M-6 2v4M0 2v4M6 2v4" strokeWidth="2" />
        <rect x="-9" y="-5" width="18" height="9" rx="1.5" fill={ink} />
        <path d="M-5-1h5" stroke="var(--accent)" />
      </g>
      <g fill="none">
        {[16, 11].map((size) => (
          <path
            key={size}
            d={`M-119 44L${elbowX} ${elbowY}L${x} ${y}`}
            strokeWidth={size}
            stroke={size === 16 ? ink : paper}
          />
        ))}
      </g>
      <circle cx="-119" cy="44" r="10" />
      <circle cx="-119" cy="44" r="4" fill={ink} />
      <circle cx={elbowX} cy={elbowY} r="10" />
      <circle cx={elbowX} cy={elbowY} r="4" fill="var(--accent)" />
      <g transform={`translate(${x} ${y})`}>
        {[-1, 1].map((side) => (
          <path
            key={side}
            transform={`scale(${side} 1) rotate(${(closed - 1) * 21})`}
            d="M4 3l7 6v8"
            strokeWidth="4"
            fill="none"
          />
        ))}
        <circle r="7" />
        <circle r="2" fill={ink} />
      </g>
    </g>
  );
}

function Computer({ time }: { time: number }) {
  const cursor = 17 + 24 * ((time + 1) % 1);
  return (
    <g>
      <path d="M62 36v15l-9 5v4h31v-4l-9-5V36" fill="#cccac3" />
      <rect x="36" y="-2" width="60" height="45" rx="5" />
      <rect x="40" y="2" width="52" height="34" rx="2" fill={ink} />
      <path d="M62 39h9" strokeWidth="2" />
      <g transform="translate(46 10)" fill="none" strokeWidth="3">
        <path d="M0 0l4 4-4 4M9 8h5" stroke="var(--accent)" />
        <path d="M11 0h14m5 0h8M20 8h15" stroke={paper} />
        <path d={`M0 17H${cursor - 6}`} stroke={paper} />
        <path d={`M${cursor} 14v6`} stroke="var(--accent)" />
      </g>
      <path d="M3 60v-5l39-3 3 8Z" />
      <path d="M9 54v-2m6 2v-2m6 2v-3m6 3v-3m6 2v-3m6 2v-2" strokeWidth="3" />
    </g>
  );
}

export default function Workstation({ amount, time }: { amount: number; time: number }) {
  if (!amount) return null;
  return (
    <g transform={`translate(0 ${100 * (1 - amount)}) scale(1 ${amount})`} opacity={amount}>
      <path d="M-128 67v32h8V67M-35 67v32h7V67M27 67v32h8V67M75 67v32h8V67" fill={ink} />
      <rect x="-137" y="61" width="117" height="7" rx="2" />
      <rect x="1" y="61" width="89" height="7" rx="2" />
      <AssemblyArm time={time} />
      <Computer time={time} />
    </g>
  );
}
