const ink = '#181817';
const paper = '#fffefa';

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
      <path d="M27 67v32h8V67M75 67v32h8V67" fill={ink} />
      <rect x="1" y="61" width="89" height="7" rx="2" />
      <Computer time={time} />
    </g>
  );
}
