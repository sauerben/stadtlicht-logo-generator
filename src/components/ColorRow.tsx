import React from "react";
import { Group, Text, ColorInput } from "@mantine/core";
import { hexToHsl, toHex, type HslColor } from "../utils/colors";

type Props = {
  idx: number;
  label: string;
  color: HslColor;
  onChange: (i: number, c: HslColor) => void;
};

export default function ColorRow({ idx, label, color, onChange }: Props) {
  const hex = toHex(color);
  const onHexChange = (val: string) => {
    if (/^#?[0-9a-fA-F]{6}$/.test(val)) {
      const v = val.startsWith("#") ? val : `#${val}`;
      onChange(idx, hexToHsl(v));
    }
  };
  return (
    <Group justify="space-between" gap="sm" wrap="nowrap" mt={"xs"}>
      <Text size="xs" w={80} c="dimmed">
        {label}
      </Text>
      <ColorInput
        size="xs"
        format="hex"
        value={hex}
        onChange={(v) => v && onHexChange(v)}
        withPicker
        flex={1}
      />
    </Group>
  );
}
