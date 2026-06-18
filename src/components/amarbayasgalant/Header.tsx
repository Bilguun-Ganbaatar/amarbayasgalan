"use client";

import {
  Box,
  Burger,
  Button,
  Container,
  Divider,
  Drawer,
  Group,
  Image,
  SegmentedControl,
  Stack,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconArrowUpRight, IconBrandFacebook, IconChevronRight } from "@tabler/icons-react";
import type { Dispatch, SetStateAction } from "react";
import type { AmarPalette } from "./AmarbayasgalantPage";
import { scrollToSection } from "./AmarbayasgalantPage";
import type { Language, SiteContent } from "./data";
import { ThemeToggle } from "./ThemeToggle";

type HeaderProps = {
  palette: AmarPalette;
  isDark: boolean;
  language: Language;
  setLanguage: Dispatch<SetStateAction<Language>>;
  t: SiteContent;
};

export function Header({ palette, isDark, language, setLanguage, t }: HeaderProps) {
  const [opened, { close, toggle }] = useDisclosure(false);

  const handleScroll = (id: string) => {
    scrollToSection(id);
    close();
  };

  return (
    <>
      <Box
        component="header"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          width: "100%",
          zIndex: 1000,
          backdropFilter: "blur(16px)",
          background: isDark ? "rgba(15, 11, 8, 0.9)" : "rgba(255, 248, 234, 0.9)",
          borderBottom: `1px solid ${palette.border}`,
          boxShadow: isDark ? "0 10px 30px rgba(0,0,0,0.35)" : "0 10px 30px rgba(116,70,37,0.12)",
        }}
      >
        <Container size="lg">
          <Group h={76} justify="space-between" wrap="nowrap">
            <Group gap="sm" style={{ cursor: "pointer", flexShrink: 0 }} onClick={() => handleScroll("home")}>
              <Box
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  overflow: "hidden",
                  background: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: isDark
                    ? "0 8px 24px rgba(0,0,0,0.35)"
                    : "0 8px 24px rgba(116,70,37,0.16)",
                  border: `1px solid ${palette.border}`,
                }}
              >
                <Image src="/images/amar/logo.png" alt={t.logoAlt} w={48} h={48} fit="contain" />
              </Box>

              <Box visibleFrom="sm">
                <Text fw={800} fz={18} lh={1.1} c={palette.text}>
                  {t.siteName}
                </Text>
                <Text fz={12} c={palette.muted}>
                  {t.siteSubtitle}
                </Text>
              </Box>
            </Group>

            <Group gap={4} visibleFrom="md">
              {t.navItems.map((item) => (
                <Button key={item.id} variant="subtle" color="orange" onClick={() => handleScroll(item.id)}>
                  {item.label}
                </Button>
              ))}
            </Group>

            <Group gap="xs" visibleFrom="md" wrap="nowrap">
              <SegmentedControl
                size="xs"
                radius="xl"
                color="orange"
                value={language}
                onChange={(value) => setLanguage(value as Language)}
                data={[
                  { label: "MN", value: "mn" },
                  { label: "EN", value: "en" },
                ]}
              />
              <ThemeToggle />
              <Button
                component="a"
                href="https://www.google.com/maps/search/?api=1&query=Amarbayasgalant+Monastery"
                target="_blank"
                rel="noopener noreferrer"
                variant="light"
                color="orange"
                rightSection={<IconArrowUpRight size={16} />}
              >
                {t.mapButton}
              </Button>
            </Group>

            <Group hiddenFrom="md" gap="xs" wrap="nowrap">
              <SegmentedControl
                size="xs"
                radius="xl"
                color="orange"
                value={language}
                onChange={(value) => setLanguage(value as Language)}
                data={[
                  { label: "MN", value: "mn" },
                  { label: "EN", value: "en" },
                ]}
              />
              <ThemeToggle />
              <Burger opened={opened} onClick={toggle} />
            </Group>
          </Group>
        </Container>
      </Box>

      <Drawer opened={opened} onClose={close} position="right" title={t.drawerTitle} padding="lg">
        <Stack>
          {t.navItems.map((item) => (
            <Button
              key={item.id}
              variant="subtle"
              color="orange"
              fullWidth
              rightSection={<IconChevronRight size={16} />}
              onClick={() => handleScroll(item.id)}
            >
              {item.label}
            </Button>
          ))}

          <Divider />

          <Button
            component="a"
            href="https://www.facebook.com/amarbayasgalanthiid"
            target="_blank"
            rel="noopener noreferrer"
            color="blue"
            leftSection={<IconBrandFacebook size={18} />}
          >
            {t.facebookButton}
          </Button>
        </Stack>
      </Drawer>
    </>
  );
}
