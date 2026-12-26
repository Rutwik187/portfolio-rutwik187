// The same folded paper plane that signs off the contact section.
export function SendPlane({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    >
      <path d="M2 9.5 22 2l-7.5 20-4-8.5L2 9.5Z" />
      <path d="M10.5 13.5 22 2" />
    </svg>
  )
}
