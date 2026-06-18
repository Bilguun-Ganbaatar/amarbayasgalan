"use client";

import { Accordion, Box, Container, Grid, Paper, SimpleGrid, Text, ThemeIcon } from "@mantine/core";
import type { AmarPalette } from "./AmarbayasgalantPage";
import type { SiteContent } from "./data";
import { SectionHeader } from "./SectionHeader";

type InfoFaqSectionProps = {
  palette: AmarPalette;
  t: SiteContent;
};

export function InfoFaqSection({ palette, t }: InfoFaqSectionProps) {
  return (
    <Box component="section" id="info" py={90} style={{ scrollMarginTop: 90 }}>
      <Container size="lg">
        <Grid gutter={50}>
          <Grid.Col span={{ base: 12, md: 5 }}>
            <SectionHeader
              badge={t.infoFaq.badge}
              title={t.infoFaq.title}
              align="left"
              palette={palette}
              description={t.infoFaq.description}
            />

            <SimpleGrid cols={{ base: 1, sm: 3, md: 1 }} spacing="md">
              {t.infoFaq.infoItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Paper key={item.title} p="lg" radius="xl" withBorder style={{ background: palette.card, borderColor: palette.border }}>
                    <ThemeIcon color="orange" variant="light" radius="xl" mb="sm">
                      <Icon size={20} />
                    </ThemeIcon>
                    <Text fw={900}>{item.title}</Text>
                    <Text c={palette.muted} fz="sm" mt={4} lh={1.6}>
                      {item.text}
                    </Text>
                  </Paper>
                );
              })}
            </SimpleGrid>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 7 }}>
            <Accordion
              radius="lg"
              variant="separated"
              styles={{
                item: {
                  background: palette.card,
                  border: `1px solid ${palette.border}`,
                },
                control: {
                  color: palette.text,
                },
                panel: {
                  color: palette.muted,
                },
              }}
            >
              {t.infoFaq.faqItems.map((item) => (
                <Accordion.Item key={item.q} value={item.q}>
                  <Accordion.Control>
                    <Text fw={800}>{item.q}</Text>
                  </Accordion.Control>
                  <Accordion.Panel>{item.a}</Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}
