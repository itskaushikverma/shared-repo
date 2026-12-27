declare module 'react-toast-kit-js' {
  import type { ComponentType, Context, FC, ReactElement, ReactNode } from 'react';

  export const ToastPosition: {
    readonly TopLeft: 'top-left';
    readonly TopCenter: 'top-center';
    readonly TopRight: 'top-right';
    readonly BottomLeft: 'bottom-left';
    readonly BottomRight: 'bottom-right';
  };
  export type ToastPosition = (typeof ToastPosition)[keyof typeof ToastPosition];

  export type ToastType = 'normal' | 'success' | 'error';

  export interface ToastOptions {
    duration?: number;
    icon?: ReactElement | ComponentType<any> | false | null;
    textColor?: string;
    backgroundColor?: string;
    fontFamily?: string;
    showCloseIcon?: boolean;
    showCopyButton?: boolean;
    hideOnClick?: boolean;
    position?: ToastPosition;
  }

  export interface ToastProviderProps
    extends Pick<
      ToastOptions,
      'duration' | 'fontFamily' | 'showCloseIcon' | 'showCopyButton' | 'hideOnClick' | 'position'
    > {
    children?: ReactNode;
  }

  export type ShowToast = (message: string, durationOrOptions?: number | ToastOptions) => string;

  export interface ToastApi {
    normal: ShowToast;
    success: ShowToast;
    error: ShowToast;
  }

  export interface Toast extends ToastOptions {
    id: string;
    message: string;
    type: ToastType;
    position: ToastPosition;
    isExiting?: boolean;
  }

  export interface ToastContextValue {
    toasts: Toast[];
    addToast: (message: string, options?: ToastOptions & { type?: ToastType }) => string;
    removeToast: (id: string) => void;
    startExitAnimation: (id: string) => void;
  }

  export const ToastContext: Context<ToastContextValue | null>;

  export const ToastProvider: FC<ToastProviderProps>;

  export function useToast(): ToastApi;
}
