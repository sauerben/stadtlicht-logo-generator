import React from "react";
import { Button, Menu } from "@mantine/core";

type Props = { onExport: (scale: number) => void };

export default function DownloadButton({ onExport }: Props) {
  return (
    <Button onClick={() => onExport(1)} color="blue">
      Herunterladen
    </Button>
  );
}
