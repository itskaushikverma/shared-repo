import { cn } from 'cn';
import { forwardRef, useId, useImperativeHandle, useRef, useState } from 'react';
import type {
  ChangeEvent,
  ComponentPropsWithoutRef,
  ComponentType,
  FocusEvent,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
} from 'react';
import { EyeIcon, EyeOffIcon, LockIcon } from './Icons.js';

const pickerTypes = ['date', 'datetime-local', 'month', 'time', 'week'];

export interface InputProps extends ComponentPropsWithoutRef<'input'> {
  label?: ReactNode;
  error?: ReactNode;
  helperText?: ReactNode;
  icon?: ComponentType<{ className?: string }> | null;
  suggestions?: string[];
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    error,
    helperText,
    id,
    className,
    type = 'text',
    icon: Icon = type === 'password' ? LockIcon : null,
    suggestions,
    placeholder,
    step = type === 'number' ? 'any' : undefined,
    autoComplete = suggestions ? 'off' : undefined,
    disabled,
    readOnly,
    onChange,
    onFocus,
    onBlur,
    onClick,
    onKeyDown,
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
  const listId = `${inputId}-list`;

  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!, []);

  const [showPassword, setShowPassword] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);

  const isPassword = type === 'password';
  const matches =
    open && query && suggestions && !disabled && !readOnly
      ? suggestions.filter((item) => item.toLowerCase().includes(query.toLowerCase()))
      : [];
  const listOpen = matches.length > 0;

  const openList = (value: string) => {
    if (!suggestions) return;
    setQuery(value);
    setActiveIndex(-1);
    setOpen(true);
  };

  const selectSuggestion = (value: string) => {
    const input = inputRef.current;
    if (!input) return;
    // A native input event reaches onChange, so controlled inputs and form libraries both update.
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    setOpen(false);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    openList(event.target.value);
    onChange?.(event);
  };

  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    openList(event.target.value);
    onFocus?.(event);
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    setOpen(false);
    onBlur?.(event);
  };

  const handleClick = (event: MouseEvent<HTMLInputElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || readOnly || !pickerTypes.includes(type)) return;
    try {
      event.currentTarget.showPicker?.();
    } catch {
      // Browsers refuse to open the picker in some cases, such as in a cross-origin iframe.
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.nativeEvent.isComposing || !listOpen) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((activeIndex + 1) % matches.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex(activeIndex <= 0 ? matches.length - 1 : activeIndex - 1);
    } else if (event.key === 'Enter' && matches[activeIndex] !== undefined) {
      event.preventDefault();
      selectSuggestion(matches[activeIndex]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
    }
  };

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label className="text-[0.875rem] font-medium text-(--ui-color-text)" htmlFor={inputId}>
          {label}
        </label>
      )}
      <div className="relative w-full has-[>:disabled]:opacity-50">
        <input
          {...(suggestions && {
            role: 'combobox',
            'aria-autocomplete': 'list',
            'aria-expanded': listOpen,
            'aria-controls': listOpen ? listId : undefined,
            'aria-activedescendant':
              listOpen && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined,
          })}
          {...rest}
          ref={inputRef}
          id={inputId}
          type={isPassword && showPassword ? 'text' : type}
          // :placeholder-shown, which moves the icon, needs a placeholder that is not empty.
          placeholder={placeholder || (Icon || isPassword ? ' ' : undefined)}
          step={step}
          autoComplete={autoComplete}
          disabled={disabled}
          readOnly={readOnly}
          className={cn(
            'peer m-0 box-border w-full rounded-(--ui-radius,12px) border bg-(--ui-color-surface) py-2.5 text-base outline-hidden [font-family:inherit]',
            'transition-all duration-300 not-disabled:cursor-pointer focus:ring-1 disabled:cursor-not-allowed motion-reduce:transition-none',
            'placeholder:text-(--ui-color-text-muted) placeholder:opacity-100 [.dark_&]:[color-scheme:dark]',
            'not-aria-invalid:text-(--ui-color-text) not-aria-invalid:not-focus:border-(--ui-color-border) not-aria-invalid:focus:border-(--ui-color-focus) not-aria-invalid:focus:ring-(--ui-color-focus)',
            'aria-invalid:border-(--ui-color-error) aria-invalid:text-(--ui-color-error) aria-invalid:focus:ring-(--ui-color-error)',
            type === 'number' &&
              '[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
            isPassword && '[&::-ms-reveal]:hidden',
            !Icon && (isPassword ? 'pr-10 pl-4' : 'px-4'),
            // The icon sits on the left while the input is empty, and on the right otherwise.
            Icon &&
              'pr-10 not-focus:placeholder-shown:pl-10 not-focus:not-placeholder-shown:pl-4 focus:pl-4 [&::-webkit-calendar-picker-indicator]:opacity-0',
            className,
          )}
          aria-invalid={error ? true : ariaInvalid}
          aria-describedby={
            [describedBy, errorId, helperId].filter(Boolean).join(' ') || undefined
          }
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onClick={handleClick}
          onKeyDown={handleKeyDown}
        />
        {Icon && (
          <span
            aria-hidden="true"
            className={cn(
              'absolute top-1/2 left-[calc(100%-2rem)] size-5 -translate-y-1/2 transition-all duration-500 motion-reduce:transition-none',
              'pointer-events-none text-(--ui-color-text-muted) peer-[:placeholder-shown:not(:focus)]:left-3',
              'peer-aria-invalid:text-(--ui-color-error) peer-[:focus:not([aria-invalid=true])]:text-(--ui-color-focus)',
              isPassword && 'peer-[:is(:focus,:not(:placeholder-shown))]:opacity-0',
            )}
          >
            <Icon className="block size-full" />
          </span>
        )}
        {isPassword && (
          <button
            type="button"
            aria-label="Show password"
            aria-pressed={showPassword}
            disabled={disabled}
            className={cn(
              'absolute top-1/2 left-[calc(100%-2rem)] size-5 -translate-y-1/2 transition-all duration-500 motion-reduce:transition-none',
              'm-0 rounded-sm border-0 bg-transparent p-0 text-(--ui-color-text) enabled:cursor-pointer',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ui-color-focus)',
              'peer-[:placeholder-shown:not(:focus)]:not-focus-visible:pointer-events-none',
              'peer-[:placeholder-shown:not(:focus)]:not-focus-visible:left-3',
              'peer-[:placeholder-shown:not(:focus)]:not-focus-visible:opacity-0',
            )}
            // Keeps the focus in the input.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => setShowPassword((shown) => !shown)}
          >
            {showPassword ? (
              <EyeOffIcon className="block size-full" />
            ) : (
              <EyeIcon className="block size-full" />
            )}
          </button>
        )}
        {listOpen && (
          <ul
            id={listId}
            role="listbox"
            aria-label="Suggestions"
            className="absolute top-full z-10 m-0 mt-1 box-border max-h-60 w-full list-none overflow-auto rounded-md bg-(--ui-color-popover) p-0 py-1 text-[0.875rem] text-(--ui-color-text) shadow-lg ring-1 ring-black/10"
            // Keeps the focus in the input, so that the list stays open for the click.
            onMouseDown={(event) => event.preventDefault()}
          >
            {matches.map((item, index) => (
              <li
                key={item}
                ref={(element) => {
                  if (index === activeIndex) element?.scrollIntoView({ block: 'nearest' });
                }}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={index === activeIndex}
                className="m-0 cursor-pointer px-4 py-2 select-none hover:bg-(--ui-color-highlight) aria-selected:bg-(--ui-color-highlight)"
                onClick={() => selectSuggestion(item)}
              >
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
      {error && (
        <div
          id={errorId}
          className="text-right text-[0.75rem] text-(--ui-color-error) italic"
          role="alert"
        >
          {error}
        </div>
      )}
      {helperText && (
        <div id={helperId} className="text-[0.75rem] text-(--ui-color-text-muted)">
          {helperText}
        </div>
      )}
    </div>
  );
});
