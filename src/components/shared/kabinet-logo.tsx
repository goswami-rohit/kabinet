export function KabinetLogo({
  showWordmark = true,
  className = "",
}: {
  showWordmark?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Faceted crystal/vault mark inspired by Obsidian */}
        <path
          d="M19.8 3.2L27.4 10.6L25.1 23.4L16.2 29.1L7.3 25.4L4.6 15.1L11.4 6.5L19.8 3.2Z"
          className="fill-primary"
        />
        <path
          d="M19.8 3.2L16.2 14.8L27.4 10.6L19.8 3.2Z"
          className="fill-white/25"
        />
        <path
          d="M11.4 6.5L16.2 14.8L19.8 3.2L11.4 6.5Z"
          className="fill-white/15"
        />
        <path
          d="M4.6 15.1L16.2 14.8L11.4 6.5L4.6 15.1Z"
          className="fill-black/15"
        />
        <path
          d="M16.2 14.8L16.2 29.1L25.1 23.4L16.2 14.8Z"
          className="fill-black/20"
        />
      </svg>
      {showWordmark && (
        <span className="text-base font-semibold tracking-tight text-foreground">
          Kabinet
        </span>
      )}
    </span>
  );
}