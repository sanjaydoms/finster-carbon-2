import { useRef, useState, type ReactNode } from 'react';
import { scrollState } from '../state/scrollStore';

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (scrollState.isMobile || scrollState.reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    'relative inline-flex items-center justify-center gap-3 rounded-full font-mono text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-finster-violet';

  const variantStyles = {
    primary:
      'bg-charcoal text-mineral-white px-8 py-3.5 hover:bg-finster-violet border border-charcoal hover:border-finster-violet',
    secondary:
      'bg-transparent text-charcoal px-8 py-3.5 border border-charcoal/40 hover:border-finster-violet hover:bg-finster-violet hover:text-mineral-white',
    ghost:
      'bg-mineral-white text-charcoal px-8 py-3.5 border border-mineral-white hover:bg-finster-violet hover:text-mineral-white hover:border-finster-violet',
  };

  return (
    <button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
