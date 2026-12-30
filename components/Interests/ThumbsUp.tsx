export default function ThumbsUp({ amount }: { amount: number }) {
  // Keep the thumb vertical as the forearm rises. Uncurl it near the top.
  const open = Math.max(0, (amount - 0.55) / 0.45);
  return (
    <g transform="scale(.6)" strokeWidth="3">
      <path
        d={`M-5 2L-5-3Q-2-6-2 ${-6 - 7 * open}
        Q1 ${-9 - 7 * open} 3 ${-6 - 6 * open}L3-6H10
        Q14-6 12-2L10 4Q10 7 6 7H-1Z`}
      />
      <path d="M8-2h4M7 2h4" strokeWidth="2" />
      <path
        d="M10-15l4-6m4 11 6-2m-33-4-3-6"
        opacity={open}
        stroke="var(--accent)"
        strokeWidth="3"
      />
    </g>
  );
}
