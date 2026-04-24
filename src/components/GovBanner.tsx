export default function GovBanner() {
  return (
    <div className="gov-banner">
      <div className="container-page flex items-center justify-between gap-4 py-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <svg
            viewBox="0 0 40 40"
            className="w-5 h-5 flex-shrink-0 text-forest-deep"
            aria-hidden="true"
          >
            <circle
              cx="20"
              cy="20"
              r="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              opacity="0.5"
            />
            <path
              d="M20 8 L12 20 L16 20 L16 30 L24 30 L24 20 L28 20 Z"
              fill="currentColor"
              opacity="0.85"
            />
            <circle cx="20" cy="14" r="2" fill="currentColor" />
            <path
              d="M10 22 Q20 26 30 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              opacity="0.65"
            />
          </svg>
          <span className="partner-mark truncate">
            Republic of South Africa
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-3 md:gap-5 text-xs text-neutral-600">
          <span className="partner-mark">DFFE</span>
          <span className="h-3 w-px bg-line" aria-hidden="true" />
          <span className="partner-mark">GIZ</span>
          <span className="h-3 w-px bg-line" aria-hidden="true" />
          <span className="partner-mark">SALGA</span>
        </div>
      </div>
    </div>
  );
}
