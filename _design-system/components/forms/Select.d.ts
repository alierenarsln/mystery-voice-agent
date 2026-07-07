import React from 'react';

export interface SelectOption { value: string; label: string; }

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  /** Array of strings, or { value, label } objects. */
  options?: (string | SelectOption)[];
  placeholder?: string;
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  containerStyle?: React.CSSProperties;
}

/** Native select styled to match Input, with a custom chevron. */
export function Select(props: SelectProps): JSX.Element;
