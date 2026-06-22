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
      py={{ base: 56, md: 90 }}
      style={{
        scrollMarginTop: 96,
        background: isDark ? "#160f0a" : "#fff1d2",
      }}
    >
      <Container size="lg">
        {/* Full width heading */}
        <Stack align="center" ta="center" gap="md" mb={{ base: 32, md: 48 }}>
          <Badge color="orange" variant="light">
            {donate.badge}
          </Badge>

          <Title
            order={2}
            fz={{ base: 34, sm: 42, md: 56 }}
            lh={{ base: 1.08, md: 1.02 }}
            maw={900}
          >
            {donate.title}
          </Title>
        </Stack>

        {/* Description + note card + donation card */}
        <Grid gutter={{ base: 24, md: 32 }} align="stretch">
          <Grid.Col span={{ base: 12, md: 5 }}>
            <Stack gap="md" h="100%">
              <Text
                c={palette.muted}
                fz={{ base: 15, sm: 16, md: 18 }}
                lh={1.7}
              >
                {donate.description}
              </Text>

              <Paper
                p={{ base: "lg", md: "xl" }}
                radius="xl"
                withBorder
                style={{
                  flex: 1,
                  background: palette.card,
                  borderColor: palette.border,
                }}
              >
                <Group align="flex-start" wrap="nowrap">
                  <ThemeIcon
                    size={54}
                    radius="xl"
                    color="orange"
                    variant="light"
                    style={{ flexShrink: 0 }}
                  >
                    <IconHeartHandshake size={28} />
                  </ThemeIcon>

                  <Box>
                    <Text fw={900} fz={{ base: 18, md: 20 }}>
                      {donate.noteTitle}
                    </Text>

                    <Text
                      c={palette.muted}
                      mt={8}
                      lh={1.7}
                      fz={{ base: 14, md: 15 }}
                    >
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
              h="100%"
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
                <Group justify="space-between" align="center" wrap="nowrap">
                  <Box>
                    <Text fw={900} fz={{ base: 22, md: 28 }}>
                      {donate.makeDonationTitle}
                    </Text>

                    <Text c={palette.muted} mt={4} fz={{ base: 14, md: 15 }}>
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
                  size="md"
                  radius="xl"
                  color="orange"
                  rightSection={<IconChevronRight size={18} />}
                  fullWidth
                  fz={{ base: 12, sm: 14, md: 16 }}
                  styles={{
                    root: {
                      height: 52,
                      fontWeight: 900,
                    },
                  }}
                >
                  {donate.mainButton}
                </Button>
              </Stack>
            </Paper>
          </Grid.Col>
        </Grid>

        <Box mt={{ base: 56, md: 70 }}>
          <Stack align="center" ta="center" mb={36}>
            <Badge color="orange" variant="light">
              {donate.projectBadge}
            </Badge>

            <Title
              order={3}
              fz={{ base: 30, sm: 36, md: 42 }}
              lh={1.08}
              maw={820}
            >
              {donate.projectTitle}
            </Title>

            <Text
              c={palette.muted}
              fz={{ base: 15, md: 17 }}
              lh={1.7}
              maw={760}
            >
              {donate.projectDescription}
            </Text>
          </Stack>

          <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
            {donate.projects.map((project, index) => {
              const Icon = projectIcons[index] ?? IconHeartHandshake;

              return (
                <Card
                  key={project.title}
                  p={{ base: "lg", md: "xl" }}
                  radius="xl"
                  withBorder
                  style={{
                    height: "100%",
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

                  <Text fw={900} fz={{ base: 20, md: 22 }} mt="lg">
                    {project.title}
                  </Text>

                  <Text
                    c={palette.muted}
                    lh={1.7}
                    mt="sm"
                    fz={{ base: 14, md: 15 }}
                  >
                    {project.desc}
                  </Text>
                </Card>
              );
            })}
          </SimpleGrid>
        </Box>

        <Paper
          mt={{ base: 56, md: 70 }}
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
              <Text fw={900} fz={{ base: 28, sm: 32, md: 38 }} lh={1.1}>
                {donate.otherWaysTitle}
              </Text>

              <Text
                mt="sm"
                c="rgba(255,255,255,0.82)"
                fz={{ base: 15, md: 17 }}
                lh={1.7}
              >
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

                    <Text c="rgba(255,255,255,0.78)" fz="sm" mt={3} lh={1.5}>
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
