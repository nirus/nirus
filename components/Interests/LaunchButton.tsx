import type { sequence } from './sequence';

export default function LaunchButton({
  x,
  amount,
  press,
  flash,
}: ReturnType<typeof sequence>['launcher']) {
  if (!amount) return null;
  return (
    <g transform={`translate(${x} ${100 * (1 - amount)}) scale(1 ${amount})`} opacity={amount}>
      <path d="M-19 99v-5l10-4V79H9V90L19 94V99Z" fill="#d8d6cc" />
      <path d="M-18 94h36" />
      <rect x={-23 + 4 * press} y="64" width="13" height="18" rx="4" fill="var(--accent)" />
      <rect x="-15" y="61" width="6" height="24" rx="2" fill="#181817" />
      <rect x="-11" y="52" width="34" height="36" rx="6" />
      <g transform="translate(6 69) rotate(34)" strokeWidth="2">
        <path d="M-4-1L-9 5V9L-3 6H3L9 9V5L4-1Z" fill="#181817" />
        <path d="M-4 5Q-6-4 0-12Q6-4 4 5Z" />
        <circle cy="-3" r="1.8" fill="#181817" stroke="none" />
        <path d="M-2 8L0 12L2 8Z" stroke="var(--accent)" fill="var(--accent)" />
      </g>
      <path
        d="M-7 45l-5-7M6 42v-9M19 45l6-7"
        opacity={flash}
        stroke="var(--accent)"
        strokeWidth="3"
      />
    </g>
  );
}
