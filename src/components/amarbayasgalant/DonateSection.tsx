"use client";

import {
  Badge,
  Box,
  Button,
  Card,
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
import {
  IconBuildingBank,
  IconChevronRight,
  IconGift,
  IconHeartHandshake,
  IconTools,
  IconUsers,
} from "@tabler/icons-react";
import type { AmarPalette } from "./AmarbayasgalantPage";
import type { SiteContent } from "./data";

type DonateSectionProps = {
  donate: SiteContent["donate"];
  isDark: boolean;
  palette: AmarPalette;
};

const projectIcons = [IconTools, IconBuildingBank, IconUsers];

export function DonateSection({ donate, isDark, palette }: DonateSectionProps) {
  return (
    <Box
      component="section"
      id="donate"
      py={90}
      style={{
        scrollMarginTop: 90,
        background: isDark ? "#160f0a" : "#fff1d2",
      }}
    >
      <Container size="lg">
        <Grid gutter={50} align="center">
          <Grid.Col span={{ base: 12, md: 5 }}>
            <Stack gap="lg">
              <Badge color="orange" variant="light" w="fit-content">
                {donate.badge}
              </Badge>

              <Title order={2} fz={{ base: 34, md: 52 }} lh={1.02}>
                {donate.title}
              </Title>

              <Text c={palette.muted} fz={18} lh={1.7}>
                {donate.description}
              </Text>

              <Paper
                p="lg"
                radius="xl"
                withBorder
                style={{
                  background: palette.card,
                  borderColor: palette.border,
                }}
              >
                <Group align="flex-start" wrap="nowrap">
                  <ThemeIcon
                    size={50}
                    radius="xl"
                    color="orange"
                    variant="light"
                  >
                    <IconHeartHandshake size={26} />
                  </ThemeIcon>

                  <Box>
                    <Text fw={900} fz={18}>
                      {donate.noteTitle}
                    </Text>
                    <Text c={palette.muted} mt={4} lh={1.6}>
                      {donate.note}
                    </Text>
                  </Box>
                </Group>
              </Paper>
            </Stack>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 7 }}>
            <Paper
              p={{ base: "lg", md: "xl" }}
              radius="xl"
              withBorder
              style={{
                background: isDark
                  ? "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))"
                  : "linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,248,234,0.8))",
                borderColor: palette.border,
                boxShadow: isDark
                  ? "0 20px 60px rgba(0,0,0,0.25)"
                  : "0 20px 60px rgba(116,70,37,0.14)",
              }}
            >
              <Stack gap="lg">
                <Group justify="space-between" align="center">
                  <Box>
                    <Text fw={900} fz={26}>
                      {donate.makeDonationTitle}
                    </Text>
                    <Text c={palette.muted} mt={4}>
                      {donate.amountLabel}
                    </Text>
                  </Box>

                  <ThemeIcon
                    visibleFrom="sm"
                    size={58}
                    radius="xl"
                    color="orange"
                    variant="light"
                  >
                    <IconGift size={30} />
                  </ThemeIcon>
                </Group>

                <SimpleGrid cols={{ base: 2, sm: 3 }} spacing="sm">
                  {donate.amounts.map((amount) => (
                    <Button
                      key={amount}
                      size="md"
                      radius="xl"
                      variant="light"
                      color="orange"
                    >
                      {amount}
                    </Button>
                  ))}
                </SimpleGrid>

                <Button
                  component="a"
                  href="#contact"
                  size="lg"
                  radius="xl"
                  color="orange"
                  rightSection={<IconChevronRight size={18} />}
                >
                  {donate.mainButton}
                </Button>
              </Stack>
            </Paper>
          </Grid.Col>
        </Grid>

        <Box mt={70}>
          <Stack align="center" ta="center" mb={36}>
            <Badge color="orange" variant="light">
              {donate.projectBadge}
            </Badge>

            <Title order={3} fz={{ base: 30, md: 42 }}>
              {donate.projectTitle}
            </Title>

            <Text c={palette.muted} fz={17} maw={760}>
              {donate.projectDescription}
            </Text>
          </Stack>

          <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
            {donate.projects.map((project, index) => {
              const Icon = projectIcons[index] ?? IconHeartHandshake;

              return (
                <Card
                  key={project.title}
                  p="xl"
                  radius="xl"
                  withBorder
                  style={{
                    background: palette.card,
                    borderColor: palette.border,
                  }}
                >
                  <ThemeIcon
                    size={58}
                    radius="xl"
                    color="orange"
                    variant="light"
                  >
                    <Icon size={28} />
                  </ThemeIcon>

                  <Text fw={900} fz={22} mt="lg">
                    {project.title}
                  </Text>

                  <Text c={palette.muted} lh={1.7} mt="sm">
                    {project.desc}
                  </Text>
                </Card>
              );
            })}
          </SimpleGrid>
        </Box>

        <Paper
          mt={70}
          p={{ base: "lg", md: "xl" }}
          radius="xl"
          style={{
            background:
              "linear-gradient(135deg, rgba(180,95,42,0.96), rgba(226,168,67,0.9))",
            color: "white",
          }}
        >
          <Grid align="center" gutter="xl">
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Text fw={900} fz={{ base: 28, md: 38 }} lh={1.1}>
                {donate.otherWaysTitle}
              </Text>
              <Text mt="sm" c="rgba(255,255,255,0.82)" fz={17}>
                {donate.otherWaysDescription}
              </Text>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 5 }}>
              <Stack gap="sm">
                {donate.otherWays.map((way) => (
                  <Paper
                    key={way.title}
                    p="md"
                    radius="lg"
                    style={{
                      background: "rgba(255,255,255,0.14)",
                      border: "1px solid rgba(255,255,255,0.18)",
                    }}
                  >
                    <Text fw={900}>{way.title}</Text>
                    <Text c="rgba(255,255,255,0.78)" fz="sm" mt={3}>
                      {way.text}
                    </Text>
                  </Paper>
                ))}
              </Stack>
            </Grid.Col>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}
