export function BrandMark({
  className,
  tone = "light",
}: {
  className?: string
  tone?: "light" | "dark"
}) {
  const dark = tone === "dark"

  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={className ?? "size-8 shrink-0"}
      fill="none"
    >
      <rect width="32" height="32" rx="3" fill={dark ? "#0b4a3a" : "#f4efe4"} />
      <path
        d="M8.5 23.5h6l5-11h6"
        stroke={dark ? "#f4efe4" : "#0b4a3a"}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="8.5"
        cy="23.5"
        r="2.2"
        fill={dark ? "#f4efe4" : "#0b4a3a"}
      />
      <circle
        cx="25.5"
        cy="12.5"
        r="2.2"
        fill={dark ? "#0b4a3a" : "#f4efe4"}
        stroke={dark ? "#f4efe4" : "#0b4a3a"}
        strokeWidth="2"
      />
    </svg>
  )
}
