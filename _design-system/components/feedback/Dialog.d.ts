import React from 'react';

export interface DialogProps {
  open: boolean;
  onClose?: () => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Right-aligned action row. */
  footer?: React.ReactNode;
  /** Max width in px. @default 480 */
  width?: number;
  /** @default true */
  closeButton?: boolean;
  children?: React.ReactNode;
}

/** Centered modal dialog with overlay, Escape-to-close, and pop-in animation. */
export function Dialog(props: DialogProps): JSX.Element | null;
