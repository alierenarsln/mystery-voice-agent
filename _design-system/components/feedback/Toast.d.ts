import React from 'react';

export interface ToastProps {
  /** @default "info" */
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title: React.ReactNode;
  description?: React.ReactNode;
  onClose?: () => void;
  style?: React.CSSProperties;
}

/** Single notification bar; compose your own stack/queue around it. */
export function Toast(props: ToastProps): JSX.Element;
