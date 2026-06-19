"use client";

import {
  Badge,
  Box,
  Button,
  Container,
  Grid,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { IconChevronRight, IconPhoto, IconSun } from "@tabler/icons-react";
import { scrollToSection } from "./AmarbayasgalantPage";
import type { SiteContent } from "./data";

type HeroProps = {
  hero: SiteContent["hero"];
  facts: SiteContent["facts"];
  isDark: boolean;
};

export function Hero({ hero, facts, isDark }: HeroProps) {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <Box
      component="section"
      id="home"
      style={{
        scrollMarginTop: 96,
        position: "relative",
        minHeight: isMobile ? "auto" : 720,
        display: "flex",
        alignItems: "center",
        paddingTop: isMobile ? 56 : 90,
        paddingBottom: isMobile ? 64 : 90,
      }}
    >
      <Box
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(90deg, rgba(25,13,7,0.82), rgba(25,13,7,0.5), rgba(25,13,7,0.24)), url('/images/amar/hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <Box
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 20% 20%, rgba(226,168,67,0.32), transparent 30%), linear-gradient(180deg, transparent 68%, rgba(15,11,8,0.86))",
        }}
      />

      <Container size="lg" style={{ position: "relative", zIndex: 2 }}>
        <Grid align="center" gutter={isMobile ? 24 : 48}>
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Stack gap={isMobile ? "md" : "lg"}>
              <Group>
                <Badge
                  size={isMobile ? "md" : "lg"}
                  variant="light"
                  color="orange"
                  leftSection={<IconSun size={14} />}
                >
                  {hero.badge}
                </Badge>
              </Group>

              <Title
                order={1}
                fz={isMobile ? 38 : 74}
                lh={isMobile ? 1.02 : 0.95}
                c="white"
                maw={760}
                fw={900}
              >
                {hero.title}
                <Text
                  component="span"
                  inherit
                  variant="gradient"
                  gradient={{ from: "yellow", to: "orange" }}
                >
                  {" "}
                  {hero.gradientTitle}
                </Text>
              </Title>

              <Text
                fz={isMobile ? 16 : 21}
                c="rgba(255,255,255,0.82)"
                maw={650}
                lh={1.65}
              >
                {hero.description}
              </Text>

              <Group gap="sm">
                <Button
                  size={isMobile ? "md" : "lg"}
                  color="orange"
                  radius="xl"
                  rightSection={<IconChevronRight size={18} />}
                  onClick={() => scrollToSection("visit")}
                >
                  {hero.primaryButton}
                </Button>

                <Button
                  size={isMobile ? "md" : "lg"}
                  variant="white"
                  color="dark"
                  radius="xl"
                  leftSection={<IconPhoto size={18} />}
                  onClick={() => scrollToSection("gallery")}
                >
                  {hero.secondaryButton}
                </Button>
              </Group>
            </Stack>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 5 }}>
            <Paper
              p={isMobile ? "md" : "lg"}
              radius="xl"
              style={{
                background: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.22)",
                backdropFilter: "blur(16px)",
              }}
            >
              <SimpleGrid cols={{ base: 1, xs: 2 }} spacing="sm">
                {facts.map((fact) => {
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

                      <Text fw={800} c="white" lh={1.25} fz={15}>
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
