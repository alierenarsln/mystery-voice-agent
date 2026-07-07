import React from 'react';

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean, event: React.SyntheticEvent) => void;
  label?: React.ReactNode;
  disabled?: boolean;
  /** @default "md" */
  size?: 'sm' | 'md';
  id?: string;
  style?: React.CSSProperties;
}

/** On/off toggle switch with optional label. */
export function Switch(props: SwitchProps): JSX.Element;
