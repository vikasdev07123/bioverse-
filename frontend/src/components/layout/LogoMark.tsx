/** Inline SVG hexagon outline in lime with a tiny double helix inside. */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 2.5L27.7 9.25V22.75L16 29.5L4.3 22.75V9.25L16 2.5Z"
        stroke="#9FC96B"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M11 10C14 12.6 18 12.6 21 10M11 22C14 19.4 18 19.4 21 22M11.6 16H20.4"
        stroke="#9FC96B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="11" cy="10" r="1.4" fill="#9FC96B" />
      <circle cx="21" cy="22" r="1.4" fill="#67B7C2" />
    </svg>
  );
}
