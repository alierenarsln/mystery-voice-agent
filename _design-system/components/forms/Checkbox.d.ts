import React from 'react';

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean, event: React.SyntheticEvent) => void;
  label?: React.ReactNode;
  disabled?: boolean;
  id?: string;
  style?: React.CSSProperties;
}

/** Checkbox with optional inline label; controlled or uncontrolled. */
export function Checkbox(props: CheckboxProps): JSX.Element;
