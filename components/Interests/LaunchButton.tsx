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
      <rect x="-11" y={39 + 5 * press} width="22" height="15" rx="5" fill="var(--accent)" />
      <rect x="-14" y="49" width="28" height="5" rx="2" fill="#181817" />
      <rect x="-17" y="53" width="34" height="35" rx="6" />
      <g transform="translate(0 70) rotate(34)" strokeWidth="2">
        <path d="M-4-1L-9 5V9L-3 6H3L9 9V5L4-1Z" fill="#181817" />
        <path d="M-4 5Q-6-4 0-12Q6-4 4 5Z" />
        <circle cy="-3" r="1.8" fill="#181817" stroke="none" />
        <path d="M-2 8L0 12L2 8Z" stroke="var(--accent)" fill="var(--accent)" />
      </g>
      <path
        d="M14 37l4-7M19 43l9-3M5 31l1-7"
        opacity={flash}
        stroke="var(--accent)"
        strokeWidth="3"
      />
    </g>
  );
}
