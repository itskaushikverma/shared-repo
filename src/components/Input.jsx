import { forwardRef, useId } from 'react';

const inputClasses =
  'ui:m-0 ui:box-border ui:w-full ui:rounded ui:border ui:border-border ui:bg-surface ui:px-3 ui:py-2 ' +
  'ui:[font-family:inherit] ui:text-base ui:leading-tight ui:text-text ' +
  'ui:placeholder:text-text-muted ui:placeholder:opacity-100 ui:aria-invalid:border-error ' +
  'ui:focus-visible:outline-2 ui:focus-visible:outline-offset-2 ui:focus-visible:outline-focus ' +
  'ui:disabled:cursor-not-allowed ui:disabled:opacity-60';

/**
 * Text input with an optional label, helper text and error message. Also
 * accepts every native `<input>` prop, and forwards its ref to the `<input>`
 * element.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.label] Label linked to the input.
 *   Without it, pass `aria-label` or `aria-labelledby`.
 * @param {import('react').ReactNode} [props.error] Error message. Also marks
 *   the input as invalid.
 * @param {import('react').ReactNode} [props.helperText] Hint below the input.
 * @param {string} [props.id] Input id. Generated when omitted.
 * @param {string} [props.className] Extra class for the `<input>` element.
 */
export const Input = forwardRef(function Input(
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
    <div className="ui:flex ui:flex-col ui:gap-1.5">
      {label && (
        <label className="ui:text-[0.875rem] ui:font-semibold ui:text-text" htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        {...rest}
        ref={ref}
        id={inputId}
        className={[inputClasses, className].filter(Boolean).join(' ')}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={
          [describedBy, errorId, helperId].filter(Boolean).join(' ') || undefined
        }
      />
      {error && (
        <div id={errorId} className="ui:text-[0.875rem] ui:text-error" role="alert">
          {error}
        </div>
      )}
      {helperText && (
        <div id={helperId} className="ui:text-[0.875rem] ui:text-text-muted">
          {helperText}
        </div>
      )}
    </div>
  );
});
