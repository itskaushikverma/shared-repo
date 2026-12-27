import { cn } from 'cn';
import { forwardRef, useId } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

const inputClasses =
  'm-0 box-border w-full rounded-(--ui-radius,6px) border not-aria-invalid:border-(--ui-color-border) bg-(--ui-color-surface) px-3 py-2 ' +
  '[font-family:inherit] text-base leading-tight text-(--ui-color-text) ' +
  'placeholder:text-(--ui-color-text-muted) placeholder:opacity-100 aria-invalid:border-(--ui-color-error) ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ui-color-focus) ' +
  'disabled:cursor-not-allowed disabled:opacity-60 [.dark_&]:[color-scheme:dark]';

export interface InputProps extends ComponentPropsWithoutRef<'input'> {
  label?: ReactNode;
  error?: ReactNode;
  helperText?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    error,
    helperText,
    id,
    className,
    'aria-describedby': describedBy,
    'aria-invalid': ariaInvalid,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = error ? `${inputId}-error` : undefined;
  const helperId = helperText ? `${inputId}-helper` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-[0.875rem] font-semibold text-(--ui-color-text)" htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        {...rest}
        ref={ref}
        id={inputId}
        className={cn(inputClasses, className)}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={
          [describedBy, errorId, helperId].filter(Boolean).join(' ') || undefined
        }
      />
      {error && (
        <div id={errorId} className="text-[0.875rem] text-(--ui-color-error)" role="alert">
          {error}
        </div>
      )}
      {helperText && (
        <div id={helperId} className="text-[0.875rem] text-(--ui-color-text-muted)">
          {helperText}
        </div>
      )}
    </div>
  );
});
