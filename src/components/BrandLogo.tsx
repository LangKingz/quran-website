export function BrandLogo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="48" height="48" rx="12" fill="#1F6E58" />
      <rect x="2" y="2" width="44" height="44" rx="10" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1.5" />
      <path
        d="M14 15.5C14 14.12 15.12 13 16.5 13H22C23.1 13 24 13.9 24 15V34C24 32.9 23.1 32 22 32H16.5C15.12 32 14 30.88 14 29.5V15.5Z"
        stroke="#F8F6F1"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M34 15.5C34 14.12 32.88 13 31.5 13H26C24.9 13 24 13.9 24 15V34C24 32.9 24.9 32 26 32H31.5C32.88 32 34 30.88 34 29.5V15.5Z"
        stroke="#F8F6F1"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="10" r="2" fill="#D4AF37" />
    </svg>
  );
}
