export function BrandMark({ className = 'size-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="16" fill="#0D3B22" />
      <circle cx="32" cy="32" r="22.5" stroke="#C49B45" strokeWidth="1.75" />
      <path
        d="M32 15.5C24.8 21.8 21 29.1 21 36.2C21 42.3 25.9 47.2 32 47.2C38.1 47.2 43 42.3 43 36.2C43 29.1 39.2 21.8 32 15.5Z"
        fill="#165634"
        stroke="#E6CA7A"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M32 45.8V24M32 37.5L26 32.5M32 32.5L38 28.2"
        stroke="#E6CA7A"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
