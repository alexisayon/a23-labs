export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path
        d="M5 7.5h9.2v5H6.3V24h9.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M17.5 7.5H27v16.5H17.5M17.5 15.6H26"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M5 27.4h22"
        stroke="#F26A38"
        strokeWidth="1.75"
        strokeLinecap="square"
      />
    </svg>
  );
}
