const ink = '#181817';
const paper = '#fffefa';

// The flask moves with the left hand. Keep the surface of the liquid level
// as the glass tilts, and release a staggered stream of bubbles.
export function Flask({ time, tilt }: { time: number; tilt: number }) {
  const slope = 11 * Math.tan((tilt * Math.PI) / 180);
  return (
    <g strokeWidth="2.4" fill={paper}>
      <path d="M-5-8H5V6L16 25Q19 31 12 31H-12Q-19 31-16 25L-5 6Z" />
      <path
        d={`M-11 ${17 + slope}L11 ${17 - slope}L16 26Q18 31 12 31H-12Q-18 31-16 26Z`}
        fill="var(--accent)"
      />
      <path d="M-7-8H7" strokeWidth="4" />
      <path d="M-7 21l-3 5" stroke={paper} />
      {[0, 1, 2].map((i) => {
        const p = ((time + 2 + i * 0.5) % 1.5) / 1.5;
        return (
          <circle
            key={i}
            cx={6 * Math.sin(p * 7 + i)}
            cy={-11 - p * 25}
            r={1.4 + 2 * p}
            opacity={Math.sin(p * Math.PI)}
            fill={i === 0 ? 'var(--accent)' : paper}
            strokeWidth="1.8"
          />
        );
      })}
    </g>
  );
}

export function Coat() {
  return (
    <g fill={paper} strokeWidth="2.2">
      <path d="M-19-26L-8-30L0-10L8-30L19-26L15-9L20 16H3L0 11L-3 16H-20L-15-9Z" />
      <path
        d="M-8-30L-14-23L-9-22L-12-19L0-8L12-19L9-22L14-23L8-30M0-8V11"
        fill="none"
        strokeWidth="1.7"
      />
      <path d="M5-5v7h7v-7Z" />
      <path d="M9-9v4" stroke="var(--accent)" />
      <path d="M-5-4v.2M-5 3v.2" strokeWidth="3" />
    </g>
  );
}

export function Workbench({ amount, time }: { amount: number; time: number }) {
  if (!amount) return null;
  const amplitude = 6 + 4 * Math.sin(time * 4);
  const trace = Array.from(
    { length: 49 },
    (_, i) => `${i ? 'L' : 'M'}${i} ${amplitude * Math.sin((i * Math.PI) / 12 - time * 5)}`,
  ).join('');
  return (
    <g transform={`translate(0 ${100 * (1 - amount)}) scale(1 ${amount})`} opacity={amount}>
      <path d="M-77 60v39h8V60M69 60v39h8V60" fill={ink} />
      <rect x="-89" y="53" width="178" height="8" rx="2" />
      <path d="M-83 57h35M61 57h20" strokeWidth="1.5" />
      <g transform="translate(29 3)">
        <rect width="59" height="50" rx="5" />
        <rect x="4" y="4" width="51" height="28" rx="3" fill={ink} />
        <g transform="translate(5.5 18)" fill="none">
          <path
            d="M0 0H48M12-12V12M24-12V12M36-12V12"
            stroke={paper}
            opacity=".35"
            strokeWidth="1.4"
          />
          <path d={trace} stroke="var(--accent)" strokeWidth="3.2" />
        </g>
        <circle cx="18" cy="39" r="6" fill={ink} />
        <circle cx="35" cy="41" r="3" />
        <path d="M44 39h8M44 44h8" strokeWidth="2" />
      </g>
      <g transform="translate(-86 53)">
        {[5, 15].map((x, i) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M-3-26V-4a3 3 0 0 0 6 0V-26M-4-26H4" strokeWidth="2" />
            <path
              d={`M0-4v${-9 - i * 3}`}
              stroke={i === 1 ? 'var(--accent)' : ink}
              strokeWidth="3"
            />
          </g>
        ))}
        <path d="M-1-12H21M-1-1H21" strokeWidth="4" />
      </g>
    </g>
  );
}
