import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. @default "primary" */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg' | 'icon';
  disabled?: boolean;
  /** Shows a spinner and blocks interaction. */
  loading?: boolean;
  /** Icon node rendered before the label. */
  leadingIcon?: React.ReactNode;
  /** Icon node rendered after the label. */
  trailingIcon?: React.ReactNode;
  fullWidth?: boolean;
  children?: React.ReactNode;
}

/**
 * Primary action control for Mystery Voice.
 * @startingPoint section="Forms" subtitle="Buttons in every variant and size" viewport="700x220"
 */
export function Button(props: ButtonProps): JSX.Element;
