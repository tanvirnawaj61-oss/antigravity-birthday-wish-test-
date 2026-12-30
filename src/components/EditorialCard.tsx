import type { ReactNode } from 'react';

interface EditorialCardProps {
  children: ReactNode;
  className?: string;
}

export function EditorialCard({ children, className = '' }: EditorialCardProps) {
  return (
    <div className={`editorial-card ${className}`.trim()}>{children}</div>
  );
}
