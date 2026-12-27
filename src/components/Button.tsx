import { cn } from 'cn';
import type { ComponentProps } from 'react';
import { useRipple } from './Ripple.js';

export interface ButtonProps extends ComponentProps<'button'> {
  loading?: boolean;
  disableRipple?: boolean;
  spinnerClassName?: string;
}

export function Button({
  className,
  spinnerClassName,
  loading = false,
  disabled = false,
  type = 'button',
  disableRipple = false,
  onClick,
  children,
  ...props
}: ButtonProps) {
  const { ripples, addRipple } = useRipple();

  return (
    <button
      data-slot="button"
      aria-busy={loading || undefined}
      {...props}
      type={type}
      className={cn('relative flex items-center gap-1.5', loading && '[&>svg]:hidden', className)}
      disabled={disabled}
      onClick={(event) => {
        if (!disableRipple) addRipple(event);
        onClick?.(event);
      }}
    >
      {loading && (
        <span
          className={cn(
            'size-[1em] animate-spin',
            spinnerClassName,
          )}
          aria-hidden="true"
        >
          <svg
            className="size-full"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
        </span>
      )}
      {children}
      {ripples}
    </button>
  );
}
