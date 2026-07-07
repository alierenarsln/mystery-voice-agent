import React from 'react';

export interface TabItem {
  value: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  /** Count/label chip shown after the tab label. */
  badge?: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** @default "underline" */
  variant?: 'underline' | 'pill';
  style?: React.CSSProperties;
}

/** Horizontal tab bar; underline (page nav) or pill (segmented) variant. */
export function Tabs(props: TabsProps): JSX.Element;
