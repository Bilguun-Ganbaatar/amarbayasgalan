"use client";

import { Container, Paper, SimpleGrid, Text } from "@mantine/core";
import type { AmarPalette } from "./AmarbayasgalantPage";
import type { QuickStat } from "./data";

type FactStripProps = {
  palette: AmarPalette;
  stats: QuickStat[];
};

export function FactStrip({ palette, stats }: FactStripProps) {
  return (
    <Container size="lg" mt={-44} style={{ position: "relative", zIndex: 5 }}>
      <Paper
        p="lg"
        radius="xl"
        withBorder
        style={{
          background: palette.card,
          borderColor: palette.border,
          backdropFilter: "blur(14px)",
          boxShadow: "0 22px 70px rgba(43,26,18,0.18)",
        }}
      >
        <SimpleGrid cols={{ base: 2, md: 4 }} spacing="lg">
          {stats.map((item) => (
            <div key={item.label}>
              <Text fw={900} fz={{ base: 24, md: 32 }} c={palette.accent}>
                {item.value}
              </Text>
              <Text c={palette.muted} fz="sm">
                {item.label}
              </Text>
            </div>
          ))}
        </SimpleGrid>
      </Paper>
    </Container>
  );
}
