"use client";

import {
  Box,
  Button,
  Container,
  Grid,
  Group,
  Paper,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { IconArrowUpRight } from "@tabler/icons-react";
import type { AmarPalette } from "./AmarbayasgalantPage";
import type { SiteContent } from "./data";
import { SectionHeader } from "./SectionHeader";

type HistorySectionProps = {
  palette: AmarPalette;
  t: SiteContent;
};

export function HistorySection({ palette, t }: HistorySectionProps) {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <Box
      component="section"
      id="history"
      pt={{ base: 56, md: 72 }}
      pb={{ base: 56, md: 90 }}
      style={{ scrollMarginTop: 90 }}
    >
      <Container size="lg">
        <Grid gutter={50}>
          <Grid.Col span={{ base: 12, md: 5 }}>
            <SectionHeader
              badge={t.history.badge}
              title={t.history.title}
              align="left"
              palette={palette}
              description={t.history.description}
            />

            <Button
              component="a"
              href="https://en.wikipedia.org/wiki/Amarbayasgalant_Monastery"
              target="_blank"
              rel="noopener noreferrer"
              variant="light"
              color="orange"
              radius="xl"
              rightSection={<IconArrowUpRight size={16} />}
            >
              {t.history.sourceButton}
            </Button>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 7 }}>
            <Stack gap="md">
              {t.history.items.map((item) => (
                <Paper
                  key={item.year}
                  p={isMobile ? "md" : "lg"}
                  radius="xl"
                  withBorder
                  style={{
                    background: palette.card,
                    borderColor: palette.border,
                  }}
                >
                  <Group align="center" wrap="nowrap">
                    <ThemeIcon
                      size={56}
                      radius="xl"
                      color="orange"
                      variant="light"
                    >
                      <Text fw={900}>{item.year}</Text>
                    </ThemeIcon>

                    <Box>
                      <Title order={3} fz={20}>
                        {item.title}
                      </Title>
                      <Text c={palette.muted} mt={4} lh={1.6}>
                        {item.desc}
                      </Text>
                    </Box>
                  </Group>
                </Paper>
              ))}
            </Stack>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}
