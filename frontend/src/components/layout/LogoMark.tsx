/** Understated geometric DNA-orbit logo mark for BIOVERSE. */
export function LogoMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      <path
        d="M8.5 7.5C12 10.5 16 10.5 19.5 7.5M8.5 20.5C12 17.5 16 17.5 19.5 20.5M9.5 14H18.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="8.5" cy="7.5" r="1.75" fill="#22D3EE" />
      <circle cx="19.5" cy="20.5" r="1.75" fill="#8B5CF6" />
      <circle cx="14" cy="14" r="1.5" fill="#22D3EE" />
    </svg>
  );
}
