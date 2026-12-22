interface FinsterLogoProps {
  inverted?: boolean;
}

const LOGO_MASK = 'url(/images/finster-logo.png) center / contain no-repeat';

/** Official Finster Carbon logo: brand purple on light sections, white on dark ones. */
export function FinsterLogo({ inverted = false }: FinsterLogoProps) {
  return (
    <span
      role="img"
      aria-label="Finster Carbon"
      className="block h-8 md:h-9 aspect-[2024/400] transition-colors duration-500"
      style={{
        backgroundColor: inverted ? '#FFFFFF' : '#4D3A6D',
        WebkitMask: LOGO_MASK,
        mask: LOGO_MASK,
      }}
    />
  );
}
