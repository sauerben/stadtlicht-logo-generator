import React from "react";
import { LOGOS, type LogoKey } from "../logos/SampleLogos";
import { SimpleGrid, Card, Text, Box } from "@mantine/core";

export default function LogoChooser({
  value,
  onChange,
  colors,
  text,
}: {
  value: LogoKey;
  onChange: (k: LogoKey) => void;
  colors: string[];
  text: string;
}) {
  return (
    <SimpleGrid
      cols={3}
      spacing="xs"
      breakpoints={[{ maxWidth: "sm", cols: 2 }]}
    >
      {Object.entries(LOGOS).map(([k, v]) => {
        const Selected = v.component;
        const active = value === (k as LogoKey);
        return (
          <Card
            key={k}
            withBorder
            radius="md"
            p="xs"
            style={{
              cursor: "pointer",
              borderColor: active
                ? "var(--mantine-primary-color-filled)"
                : undefined,
            }}
            onClick={() => onChange(k as LogoKey)}
          >
            <Box
              style={{
                aspectRatio: "1 / 1",
                display: "grid",
                placeItems: "center",
              }}
            >
              <Selected colors={colors} text={text} size={88} />
            </Box>
            <Text size="xs" c="dimmed" ta="center" mt={4} lineClamp={1}>
              {v.name}
            </Text>
          </Card>
        );
      })}
    </SimpleGrid>
  );
}
