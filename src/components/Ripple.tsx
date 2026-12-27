import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';

interface RippleItem {
  key: number;
  size: number;
  x: number;
  y: number;
}

interface RippleProps {
  item: RippleItem;
  onDone: (key: number) => void;
}

function Ripple({ item, onDone }: RippleProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const { key, size, x, y } = item;

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element?.animate) {
      onDone(key);
      return;
    }

    const animation = element.animate(
      [
        { scale: '0', opacity: 0.35 },
        { scale: '2', opacity: 0 },
      ],
      {
        duration: Math.min(Math.max(10 * size, 200), size > 100 ? 750 : 500),
        easing: 'ease',
      },
    );
    animation.onfinish = () => onDone(key);

    return () => animation.cancel();
  }, [key, size, onDone]);

  return (
    <span
      ref={ref}
      className="absolute rounded-full bg-current opacity-0"
      style={{ left: x, top: y, width: size, height: size }}
    />
  );
}

export function useRipple() {
  const [items, setItems] = useState<RippleItem[]>([]);
  const nextKey = useRef(0);

  const addRipple = useCallback((event: MouseEvent<HTMLElement>) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const fromKeyboard = event.detail === 0;
    const x = fromKeyboard ? rect.width / 2 : event.clientX - rect.left;
    const y = fromKeyboard ? rect.height / 2 : event.clientY - rect.top;
    const key = nextKey.current++;

    setItems((prev) => [...prev, { key, size, x: x - size / 2, y: y - size / 2 }]);
  }, []);

  const removeRipple = useCallback((key: number) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const ripples = items.length > 0 && (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -inset-px overflow-hidden rounded-[inherit]"
    >
      {items.map((item) => (
        <Ripple key={item.key} item={item} onDone={removeRipple} />
      ))}
    </span>
  );

  return { ripples, addRipple };
}
