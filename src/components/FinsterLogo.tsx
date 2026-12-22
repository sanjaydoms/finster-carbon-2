interface FinsterLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export function FinsterLogo({ inverted = false, compact = false }: FinsterLogoProps) {
  const ink = inverted ? '#F4F3F0' : '#121316';
  const muted = inverted ? '#B4B7BE' : '#52545A';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Architectural circular recovery mark */}
        <circle cx="18" cy="18" r="15.5" stroke={ink} strokeWidth="1.4" />
        <path
          d="M18 6.5A11.5 11.5 0 0 1 29.5 18"
          stroke="#6B5CE7"
          strokeWidth="2.2"
          strokeLinecap="square"
        />
        <circle cx="18" cy="18" r="5.2" stroke={ink} strokeWidth="1.4" />
        <circle cx="18" cy="18" r="1.8" fill={ink} />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className="font-display text-sm md:text-base font-semibold tracking-[0.22em] uppercase"
            style={{ color: ink }}
          >
            FINSTER
          </span>
          <span
            className="font-mono text-[8.5px] font-medium tracking-[0.34em] uppercase mt-1"
            style={{ color: muted }}
          >
            CARBON
          </span>
        </span>
      )}
    </span>
  );
}
