function Led({ index, lit }: { index: number; lit: boolean }) {
  return (
    <g transform={`translate(${index * 29} 0)`}>
      <path d="M-4 8v14M4 8v14" />
      <path fill={lit ? 'var(--accent)' : '#dfddd4'} d="M-8 9V0a8 8 0 1 1 16 0v9Z" />
      <path d="M-10 9h20" strokeWidth="3" />
      <path d="M-4 1v-1q0-3 3-4" fill="none" stroke="white" strokeWidth="2" />
      <path opacity={lit ? 1 : 0} d="M-10-10l-4-4M0-14v-6m10 10 4-4" stroke="var(--accent)" />
    </g>
  );
}

export default function Circuit({ lights, press }: { lights: number; press: number }) {
  return (
    <g transform="translate(-49 0)">
      <g transform={`translate(${press * 4} 0)`}>
        <rect x="-16" y="66" width="13" height="14" rx="3" fill="var(--accent)" />
      </g>
      <rect x="-7" y="63" width="8" height="20" rx="2" fill="#181817" />
      <path d="M0 63 13 48h79l7 37-14 15H0Z" fill="#181817" />
      <path d="M0 61 12 48h86L86 61Z" fill="#f3f1ea" />
      <path d="M86 61 98 48v38L86 99Z" fill="#c6c4bb" />
      <rect x="0" y="61" width="86" height="36" rx="3" />
      <g fill="none" strokeWidth="1.8">
        <path d="M32 74H21l-6-6H8m24 12H12m20 6H21l-5 5H8M54 74h8l6-6h10M54 85h10l6 6h8" />
        <circle cx="8" cy="68" r="2" />
        <circle cx="8" cy="91" r="2" />
        <circle cx="78" cy="68" r="2" />
        <circle cx="78" cy="91" r="2" />
        <path d="M35 67v24m6-24v24m6-24v24m6-24v24" />
      </g>
      <rect x="30" y="71" width="28" height="16" rx="2" fill="#181817" />
      <circle cx="35" cy="76" r="1.6" fill="#fffefa" stroke="none" />
      <path d="M69 79h10" strokeWidth="4" />
      <g transform="translate(20 32)">
        {[0, 1, 2].map((index) => (
          <Led key={index} index={index} lit={index < lights} />
        ))}
      </g>
    </g>
  );
}
