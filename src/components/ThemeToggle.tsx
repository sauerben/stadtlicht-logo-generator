import React from 'react';
import { SegmentedControl } from '@mantine/core';

export default function ThemeToggle({ value, onChange }: { value: 'light' | 'dark'; onChange: (v: 'light' | 'dark') => void }) {
  return (
    <SegmentedControl
      size="xs"
      value={value}
      onChange={(v) => onChange(v as 'light' | 'dark')}
      data={[{ label: 'Hell', value: 'light' }, { label: 'Dunkel', value: 'dark' }]}
    />
  );
}
