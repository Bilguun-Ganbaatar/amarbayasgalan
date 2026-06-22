"use client";

import { Box, Container, Paper, SimpleGrid, Text } from "@mantine/core";
import type { AmarPalette } from "./AmarbayasgalantPage";
import type { QuickStat } from "./data";

type FactStripProps = {
  palette: AmarPalette;
  stats?: QuickStat[];
  quickStats?: QuickStat[];
};

export function FactStrip({ palette, stats, quickStats }: FactStripProps) {
  const items = stats ?? quickStats ?? [];

  return (
    <Box
      style={{
        background: "transparent",
        position: "relative",
        zIndex: 5,
        marginTop: -46,
        marginBottom: -10,
      }}
    >
      <Container size="lg">
        <Paper
          p={{ base: "lg", md: "xl" }}
          radius="xl"
          withBorder
          style={{
            background: palette.card,
            borderColor: palette.border,
            backdropFilter: "blur(14px)",
            boxShadow: "0 22px 70px rgba(43,26,18,0.18)",
          }}
        >
          <SimpleGrid
            cols={{ base: 2, md: 4 }}
            spacing={{ base: "lg", md: "xl" }}
          >
            {items.map((item) => (
              <Box key={`${item.value}-${item.label}`}>
                <Text
                  fw={900}
                  fz={{ base: 24, md: 32 }}
                  lh={1}
                  c={palette.accent}
                >
                  {item.value}
                </Text>

                <Text
                  mt={8}
                  c={palette.muted}
                  fz={{ base: 14, md: 16 }}
                  lh={1.45}
                >
                  {item.label}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Paper>
      </Container>
    </Box>
  );
}
