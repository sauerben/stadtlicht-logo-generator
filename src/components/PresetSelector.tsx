import React from 'react';
import { PRESETS, presetToPalette } from '../utils/presets';
import type { HslColor } from '../utils/colors';
import { SimpleGrid, Card, Group, Box, Text } from '@mantine/core';

export default function PresetSelector({ onPick }: { onPick: (colors: HslColor[]) => void }) {
  return (
    <SimpleGrid cols={3} spacing="xs" breakpoints={[{ maxWidth: 'sm', cols: 2 }] }>
      {PRESETS.map((p) => (
        <Card key={p.key} withBorder radius="md" p="xs" style={{ cursor: 'pointer' }} onClick={() => onPick(presetToPalette(p))}>
          <Group gap={4} mb={6} justify="center" wrap="nowrap">
            {p.colors.map((c, i) => (
              <Box key={i} w={14} h={14} style={{ background: c }} radius="xs" />
            ))}
          </Group>
          <Text size="xs" c="dimmed" ta="center">
            {p.name}
          </Text>
        </Card>
      ))}
    </SimpleGrid>
  );
}
