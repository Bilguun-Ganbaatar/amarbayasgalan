"use client";

import { Badge, Box, Button, Container, Grid, Group, Paper, SimpleGrid, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { IconChevronRight, IconPhoto, IconSun } from "@tabler/icons-react";
import { scrollToSection } from "./AmarbayasgalantPage";
import type { SiteContent } from "./data";

type HeroProps = {
  t: SiteContent;
};

export function Hero({ t }: HeroProps) {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <Box
      component="section"
      id="home"
      style={{
        scrollMarginTop: 90,
        position: "relative",
        minHeight: isMobile ? 720 : 760,
        display: "flex",
        alignItems: "center",
      }}
    >
      <Box
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(90deg, rgba(25,13,7,0.84), rgba(25,13,7,0.50), rgba(25,13,7,0.22)), url('/images/amar/hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <Box
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 20% 20%, rgba(226,168,67,0.32), transparent 30%), linear-gradient(180deg, transparent 72%, rgba(15,11,8,0.86))",
        }}
      />

      <Container size="lg" style={{ position: "relative", zIndex: 2 }}>
        <Grid align="center" gutter={48}>
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Stack gap="lg">
              <Group>
                <Badge size="lg" variant="light" color="orange" leftSection={<IconSun size={14} />}>
                  {t.hero.badge}
                </Badge>
              </Group>

              <Title order={1} fz={isMobile ? 44 : 74} lh={0.95} c="white" maw={760} fw={900}>
                {t.hero.title}
                <Text component="span" inherit variant="gradient" gradient={{ from: "yellow", to: "orange" }}>
                  {" "}{t.hero.gradientTitle}
                </Text>
              </Title>

              <Text fz={isMobile ? 17 : 21} c="rgba(255,255,255,0.82)" maw={650}>
                {t.hero.description}
              </Text>

              <Group>
                <Button size="lg" color="orange" radius="xl" rightSection={<IconChevronRight size={18} />} onClick={() => scrollToSection("visit")}>
                  {t.hero.primaryButton}
                </Button>

                <Button size="lg" variant="white" color="dark" radius="xl" leftSection={<IconPhoto size={18} />} onClick={() => scrollToSection("gallery")}>
                  {t.hero.secondaryButton}
                </Button>
              </Group>
            </Stack>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 5 }}>
            <Paper
              p="lg"
              radius="xl"
              style={{
                background: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.22)",
                backdropFilter: "blur(16px)",
              }}
            >
              <SimpleGrid cols={{ base: 1, xs: 2 }}>
                {t.facts.map((fact) => {
                  const Icon = fact.icon;

                  return (
                    <Paper
                      key={fact.label}
                      p="md"
                      radius="lg"
                      style={{
                        background: "rgba(255,255,255,0.12)",
                        border: "1px solid rgba(255,255,255,0.12)",
                      }}
                    >
                      <ThemeIcon color="orange" variant="light" radius="xl">
                        <Icon size={20} />
                      </ThemeIcon>

                      <Text mt="sm" fz={12} c="rgba(255,255,255,0.65)">
                        {fact.label}
                      </Text>

                      <Text fw={800} c="white" lh={1.2}>
                        {fact.value}
                      </Text>
                    </Paper>
                  );
                })}
              </SimpleGrid>
            </Paper>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}
