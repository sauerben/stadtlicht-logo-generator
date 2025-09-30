import React, { useEffect, useMemo, useRef, useState } from "react";
import { LOGOS, LogoKey } from "./logos/SampleLogos";
import {
  ensureTextDarkest,
  generatePalette,
  toHex,
  type HslColor,
} from "./utils/colors";
import { exportSvgAsPng } from "./utils/download";
import ColorRow from "./components/ColorRow";
import LogoChooser from "./components/LogoChooser";
import PresetSelector from "./components/PresetSelector";
import SvgExportAnchor from "./components/SvgExportAnchor";
import ThemeToggle from "./components/ThemeToggle";
import DownloadButton from "./components/DownloadButton";
import {
  AppShell,
  ScrollArea,
  Title,
  Group,
  Container,
  MantineProvider,
  Button,
  ColorScheme,
  Burger,
  Flex,
} from "@mantine/core";
import { useDisclosure, useLocalStorage } from "@mantine/hooks";

export default function App() {
  const [logoKey, setLogoKey] = useState<LogoKey>("rings");
  const [opened, { toggle }] = useDisclosure();

  const [colors, setColors] = useState<HslColor[]>(() =>
    ensureTextDarkest(generatePalette())
  );
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [colorScheme, setColorScheme] = useLocalStorage<ColorScheme>({
    key: "color-scheme",
    defaultValue: "dark",
  });

  const textIndex = 4;
  const logoColors = useMemo(() => colors.slice(0, 4).map(toHex), [colors]);
  const textColor = useMemo(() => toHex(colors[textIndex]), [colors]);

  const handleShuffle = () => {
    const next = ensureTextDarkest(generatePalette(Math.random() * 360));
    setColors(next);
  };

  const onChangeColor = (i: number, c: HslColor) => {
    const next = [...colors];
    next[i] = c;
    const darkestIdx = next.reduce(
      (d, x, idx, arr) => (x.l < arr[d].l ? idx : d),
      0
    );
    if (darkestIdx !== textIndex) {
      [next[textIndex], next[darkestIdx]] = [next[darkestIdx], next[textIndex]];
    }
    setColors(next);
  };

  const SelectedLogo = LOGOS[logoKey].component;

  return (
    <MantineProvider
      forceColorScheme={colorScheme}
      defaultColorScheme={colorScheme}
    >
      <AppShell
        padding="md"
        header={{ height: 60 }}
        navbar={{
          width: 400,
          breakpoint: "sm",
          collapsed: { mobile: !opened },
        }}
      >
        <AppShell.Header>
          <Flex
            w="100%"
            h="100%"
            align="center"
            justify="space-between"
            p={"md"}
          >
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
            />
            <Title order={3}>Farblogo-Generator</Title>
            <DownloadButton
              onExport={(scale) => {
                if (!svgRef.current) return;
                const suffix = scale === 1 ? "" : `@${scale}x`;
                exportSvgAsPng(svgRef.current, {
                  width: 1024,
                  height: 1024,
                  scale,
                  filename: `color-logo${suffix}.png`,
                  background: null,
                });
              }}
            />
          </Flex>
        </AppShell.Header>

        <AppShell.Navbar p="md">
          <ScrollArea style={{ height: "100%" }}>
            <Title order={6} c="dimmed" mb={6}>
              Logo
            </Title>
            <ScrollArea.Autosize mah={200}>
              <LogoChooser
                value={logoKey}
                onChange={setLogoKey}
                colors={logoColors}
                text={textColor}
              />
            </ScrollArea.Autosize>

            <Flex justify="space-between" align="center" mt="md">
              <Title order={6} c="dimmed" mt="md" mb={6}>
                Farben
              </Title>
              <Button size="xs" variant="default" onClick={handleShuffle}>
                Zufall
              </Button>
            </Flex>
            <ScrollArea.Autosize mah={220}>
              <PresetSelector onPick={setColors} />
            </ScrollArea.Autosize>

            {colors.slice(0, 4).map((c, i) => (
              <ColorRow
                key={i}
                idx={i}
                label={`Farbe ${i + 1}`}
                color={c}
                onChange={onChangeColor}
              />
            ))}
            <div style={{ height: 8 }} />
            <ColorRow
              idx={textIndex}
              label="Text"
              color={colors[textIndex]}
              onChange={onChangeColor}
            />

            <Group mt={40}>
              <ThemeToggle
                value={colorScheme === "dark" ? "dark" : "light"}
                onChange={(v) => setColorScheme(v)}
              />
            </Group>
          </ScrollArea>
        </AppShell.Navbar>

        <AppShell.Main>
          <Group
            className="preview-root"
            justify="center"
            p="lg"
            style={{
              border: "1px solid var(--mantine-color-default-border)",
              borderRadius: 12,
            }}
          >
            <SelectedLogo colors={logoColors} text={textColor} size={512} />
          </Group>
          <SvgExportAnchor onReady={(node) => (svgRef.current = node)} />
        </AppShell.Main>
      </AppShell>
    </MantineProvider>
  );
}
