export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#0b4f6c" />
      <g fill="none" strokeLinecap="round">
        <path d="M10 12H38" stroke="#fff" strokeWidth="4.5" />
        <path d="M30 12C30 23 14 20 14 28S30 31 30 37" stroke="#8fd0e6" strokeWidth="4.5" />
      </g>
      <circle cx="30" cy="39" r="3.5" fill="#fff" />
    </svg>
  );
}
export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <LogoMark />
      <span className="text-2xl font-bold leading-none">ধারা</span>
    </span>
  );
}
