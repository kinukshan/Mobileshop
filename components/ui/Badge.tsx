import React from 'react';

interface BadgeProps {
  variant: 'success' | 'error' | 'warning' | 'info';
  children: React.ReactNode;
  id?: string;
  ariaLabel?: string;
}

export default function Badge({ variant, children, id, ariaLabel }: BadgeProps) {
  const styles = {
    success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    error: 'bg-red-50 text-red-800 border-red-200',
    warning: 'bg-amber-50 text-amber-800 border-amber-200',
    info: 'bg-blue-50 text-blue-800 border-blue-200'
  };

  return (
    <span
      id={id}
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full border ${styles[variant]} font-mono`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${
        variant === 'success' ? 'bg-emerald-600' :
        variant === 'error' ? 'bg-red-600' :
        variant === 'warning' ? 'bg-amber-600' :
        'bg-blue-600'
      }`} aria-hidden="true" />
      {children}
    </span>
  );
}
