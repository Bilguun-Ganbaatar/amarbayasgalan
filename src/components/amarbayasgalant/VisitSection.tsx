"use client";

import { Box, Button, Card, Container, Grid, Paper, SimpleGrid, Text, ThemeIcon } from "@mantine/core";
import { IconMap2 } from "@tabler/icons-react";
import type { AmarPalette } from "./AmarbayasgalantPage";
import type { SiteContent } from "./data";
import { SectionHeader } from "./SectionHeader";

type VisitSectionProps = {
  palette: AmarPalette;
  t: SiteContent;
};

export function VisitSection({ palette, t }: VisitSectionProps) {
  return (
    <Box component="section" id="visit" py={90} style={{ scrollMarginTop: 90 }}>
      <Container size="lg">
        <SectionHeader
          badge={t.visit.badge}
          title={t.visit.title}
          palette={palette}
          description={t.visit.description}
        />

        <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
          {t.visit.cards.map((card) => {
            const Icon = card.icon;

            return (
              <Card
                key={card.title}
                p="xl"
                radius="xl"
                withBorder
                style={{ background: palette.card, borderColor: palette.border }}
              >
                <ThemeIcon size={58} radius="xl" color="orange" variant="light">
                  <Icon size={28} />
                </ThemeIcon>

                <Text fw={900} fz={22} mt="lg">
                  {card.title}
                </Text>

                <Text c={palette.muted} lh={1.7} mt="sm">
                  {card.desc}
                </Text>
              </Card>
            );
          })}
        </SimpleGrid>

        <Paper
          mt="xl"
          p="xl"
          radius="xl"
          style={{
            background: "linear-gradient(135deg, rgba(180,95,42,0.95), rgba(226,168,67,0.88))",
            color: "white",
          }}
        >
          <Grid align="center">
            <Grid.Col span={{ base: 12, md: 8 }}>
              <Text fw={900} fz={28}>
                {t.visit.mapTitle}
              </Text>
              <Text mt={6} c="rgba(255,255,255,0.82)">
                {t.visit.mapDescription}
              </Text>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 4 }}>
              <Button
                component="a"
                href="https://www.google.com/maps/search/?api=1&query=Amarbayasgalant+Monastery"
                target="_blank"
                rel="noopener noreferrer"
                fullWidth
                size="lg"
                radius="xl"
                variant="white"
                color="dark"
                leftSection={<IconMap2 size={20} />}
              >
                {t.visit.mapButton}
              </Button>
            </Grid.Col>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}
