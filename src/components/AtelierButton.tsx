import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type AtelierButtonVariant = 'primary' | 'secondary' | 'ghost';

interface AtelierButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: AtelierButtonVariant;
  children: ReactNode;
  trailingHeart?: boolean;
}

export function AtelierButton({
  variant = 'primary',
  trailingHeart = false,
  className = '',
  children,
  type = 'button',
  ...props
}: AtelierButtonProps) {
  return (
    <button
      type={type}
      className={`atelier-btn atelier-btn--${variant} ${className}`.trim()}
      {...props}
    >
      <span>{children}</span>
      {trailingHeart && (
        <span className="atelier-btn__heart" aria-hidden="true">
          ♡
        </span>
      )}
    </button>
  );
}
