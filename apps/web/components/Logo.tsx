export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="11" fill="#1d1712"/>
      <g fill="none" stroke="#d9ad52" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 11V37M11 15.5Q17.500 13 24 14.500Q30.500 13 37 15.500"/>
      <path d="M11 15.500L6 27.500M11 15.500L16 27.500M37 15.500L32 27.500M37 15.500L42 27.500"/>
      </g>
      <g fill="#d9ad52"><circle cx="24" cy="10" r="2.6"/><path d="M4.500 27.500h13a6.500 5 0 01-13 0zM30.500 27.500h13a6.500 5 0 01-13 0zM19 35h10l2 2.500h1.500V40h-17v-2.500H17z"/></g>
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
