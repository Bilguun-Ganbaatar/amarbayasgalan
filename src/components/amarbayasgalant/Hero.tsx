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
import { IconChevronRight, IconPhoto, IconSun } from "@tabler/icons-react";
import { scrollToSection } from "./AmarbayasgalantPage";
import type { SiteContent } from "./data";
import classes from "./Hero.module.css";

type HeroProps = {
  t?: SiteContent;
  hero?: SiteContent["hero"];
  facts?: SiteContent["facts"];
  isDark?: boolean;
};

export function Hero({ t, hero: heroProp, facts: factsProp }: HeroProps) {
  const hero = t?.hero ?? heroProp;
  const facts = t?.facts ?? factsProp ?? [];

  if (!hero) return null;

  return (
    <Box
      component="section"
      id="home"
      className={classes.hero}
      style={{ scrollMarginTop: 90 }}
    >
      <Box aria-hidden className={classes.bgImage} />
      <Box aria-hidden className={classes.overlay} />
      <Box aria-hidden className={classes.goldGlow} />
      <Box aria-hidden className={classes.bottomFade} />

      <Container size="lg" className={classes.content}>
        <Grid align="center" gutter={{ base: 28, md: 54 }}>
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Stack gap="lg">
              <Group className={`${classes.fadeItem} ${classes.delay1}`}>
                <Badge
                  size="lg"
                  variant="light"
                  color="orange"
                  leftSection={<IconSun size={14} />}
                  className={classes.badge}
                >
                  {hero.badge}
                </Badge>
              </Group>
              <Title
                order={1}
                className={`${classes.title} ${classes.fadeItem} ${classes.delay2}`}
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
                className={`${classes.description} ${classes.fadeItem} ${classes.delay3}`}
              >
                {hero.description}
              </Text>
              <Group
                gap="md"
                className={`${classes.actions} ${classes.fadeItem} ${classes.delay4}`}
              >
                <Button
                  size="lg"
                  color="orange"
                  radius="xl"
                  rightSection={<IconChevronRight size={18} />}
                  onClick={() => scrollToSection("visit")}
                >
                  {hero.primaryButton}
                </Button>

                <Button
                  size="lg"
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

          {facts.length > 0 && (
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Paper className={classes.factsPanel} p="lg" radius="xl">
                <SimpleGrid cols={{ base: 1, xs: 2 }} spacing="md">
                  {facts.map((fact, index) => {
                    const Icon = fact.icon;

                    return (
                      <Paper
                        key={fact.label}
                        className={classes.factCard}
                        p="md"
                        radius="lg"
                        style={{
                          animationDelay: `${900 + index * 120}ms`,
                        }}
                      >
                        <ThemeIcon color="orange" variant="light" radius="xl">
                          <Icon size={20} />
                        </ThemeIcon>

                        <Text mt="sm" fz={12} c="rgba(255,255,255,0.68)">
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
          )}
        </Grid>
      </Container>
    </Box>
  );
}
