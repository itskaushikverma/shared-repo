import { forwardRef } from 'react';

const base =
  'ui:m-0 ui:box-border ui:inline-flex ui:cursor-pointer ui:items-center ui:justify-center ui:gap-[0.5em] ' +
  'ui:rounded ui:border ui:[font-family:inherit] ui:leading-tight ui:font-semibold ' +
  'ui:transition-[background-color] ui:duration-120 ui:motion-reduce:transition-none ' +
  'ui:focus-visible:outline-2 ui:focus-visible:outline-offset-2 ui:focus-visible:outline-focus ' +
  'ui:disabled:cursor-not-allowed ui:disabled:opacity-60';

const variants = {
  primary: 'ui:border-transparent ui:bg-primary ui:text-on-primary ui:enabled:hover:bg-primary-hover',
  secondary: 'ui:border-border ui:bg-surface ui:text-text ui:enabled:hover:bg-surface-hover',
};

const sizes = {
  sm: 'ui:px-3 ui:py-1.5 ui:text-sm',
  md: 'ui:px-4 ui:py-2 ui:text-base',
  lg: 'ui:px-6 ui:py-3 ui:text-lg',
};

const spinner =
  'ui:box-border ui:size-[1em] ui:flex-none ui:animate-spinner ui:rounded-full ui:border-2 ' +
  'ui:border-current ui:border-r-transparent ui:motion-reduce:[animation-duration:3s]';

/**
 * Button. Also accepts every native `<button>` prop, and forwards its ref to
 * the `<button>` element.
 *
 * @param {object} props
 * @param {'primary' | 'secondary'} [props.variant='primary'] Visual style.
 * @param {'sm' | 'md' | 'lg'} [props.size='md'] Button size.
 * @param {boolean} [props.loading=false] Shows a spinner and disables the button.
 * @param {boolean} [props.disabled=false] Disables the button.
 * @param {'button' | 'submit' | 'reset'} [props.type='button'] Native button type.
 * @param {string} [props.className] Extra class for the `<button>` element.
 * @param {import('react').ReactNode} [props.children] Button content.
 */
export const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    type = 'button',
    className,
    children,
    ...rest
  },
  ref,
) {
  const classes = [base, variants[variant], sizes[size], className]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      aria-busy={loading || undefined}
      {...rest}
      ref={ref}
      type={type}
      className={classes}
      disabled={disabled || loading}
    >
      {loading && <span className={spinner} aria-hidden="true" />}
      {children}
    </button>
  );
});
