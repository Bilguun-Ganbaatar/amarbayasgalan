"use client";

import {
  ActionIcon,
  Box,
  Burger,
  Button,
  Container,
  Drawer,
  Group,
  Image,
  SegmentedControl,
  Stack,
  Text,
  useMantineColorScheme,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import {
  IconArrowUpRight,
  IconBrandFacebook,
  IconChevronRight,
  IconMoon,
  IconSun,
} from "@tabler/icons-react";
import { useEffect, type Dispatch, type SetStateAction } from "react";
import type { AmarPalette } from "./AmarbayasgalantPage";
import { scrollToSection } from "./AmarbayasgalantPage";
import type { Language, SiteContent } from "./data";

type HeaderProps = {
  t: SiteContent;
  lang: Language;
  setLang: Dispatch<SetStateAction<Language>>;
  isDark: boolean;
  palette: AmarPalette;
};

export function Header({ t, lang, setLang, isDark, palette }: HeaderProps) {
  const [opened, { close, toggle }] = useDisclosure(false);
  const { setColorScheme } = useMantineColorScheme();

  const isDesktop = useMediaQuery("(min-width: 992px)");

  useEffect(() => {
    if (isDesktop && opened) {
      close();
    }
  }, [isDesktop, opened, close]);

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
          background: isDark
            ? "rgba(15, 11, 8, 0.92)"
            : "rgba(255, 248, 234, 0.92)",
          borderBottom: `1px solid ${palette.border}`,
          boxShadow: isDark
            ? "0 10px 30px rgba(0,0,0,0.35)"
            : "0 10px 30px rgba(116,70,37,0.12)",
          overflow: "hidden",
        }}
      >
        <Container fluid px={{ base: "md", md: 28 }}>
          <Group h={76} justify="space-between" wrap="nowrap" gap="sm">
            {/* Logo */}
            <Group
              gap="sm"
              wrap="nowrap"
              style={{
                cursor: "pointer",
                flexShrink: 0,
                minWidth: 0,
              }}
              onClick={() => handleScroll("home")}
            >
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
                  flexShrink: 0,
                }}
              >
                <Image
                  src="/images/amar/logo.png"
                  alt={t.logoAlt}
                  w={48}
                  h={48}
                  fit="contain"
                />
              </Box>

              <Box visibleFrom="sm" style={{ minWidth: 0 }}>
                <Text
                  fw={900}
                  fz={17}
                  lh={1.1}
                  style={{ whiteSpace: "nowrap" }}
                >
                  {t.siteName}
                </Text>

                <Text
                  fz={12}
                  c={palette.muted}
                  style={{ whiteSpace: "nowrap" }}
                >
                  {t.siteSubtitle}
                </Text>
              </Box>
            </Group>

            {/* Desktop nav */}
            <Box
              component="nav"
              visibleFrom="lg"
              style={{
                flex: 1,
                minWidth: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                flexWrap: "nowrap",
                overflow: "hidden",
              }}
            >
              {t.navItems.map((item) => (
                <Box
                  key={item.id}
                  component="button"
                  type="button"
                  onClick={() => handleScroll(item.id)}
                  style={{
                    border: 0,
                    outline: 0,
                    background: "transparent",
                    color: "#f97316",
                    fontWeight: 800,
                    fontSize: 14,
                    lineHeight: 1,
                    padding: "10px 10px",
                    borderRadius: 999,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                    transition: "background 0.2s ease",
                  }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.background = isDark
                      ? "rgba(249, 115, 22, 0.14)"
                      : "rgba(249, 115, 22, 0.1)";
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.background = "transparent";
                  }}
                >
                  {item.label}
                </Box>
              ))}
            </Box>

            {/* Right actions */}
            <Group gap="xs" wrap="nowrap" style={{ flexShrink: 0 }}>
              <SegmentedControl
                size="xs"
                radius="xl"
                value={lang}
                onChange={(value) => setLang(value as Language)}
                data={[
                  { label: "MN", value: "mn" },
                  { label: "EN", value: "en" },
                ]}
                color="orange"
                visibleFrom="sm"
              />

              <ActionIcon
                size={42}
                radius="xl"
                variant="light"
                color="orange"
                onClick={() => setColorScheme(isDark ? "light" : "dark")}
              >
                {isDark ? <IconSun size={20} /> : <IconMoon size={20} />}
              </ActionIcon>

              <Button
                component="a"
                href="https://www.google.com/maps/search/?api=1&query=Amarbayasgalant+Monastery"
                target="_blank"
                variant="light"
                color="orange"
                radius="lg"
                rightSection={<IconArrowUpRight size={15} />}
                visibleFrom="md"
                size="sm"
                px="sm"
                styles={{
                  root: {
                    whiteSpace: "nowrap",
                    fontWeight: 800,
                    flexShrink: 0,
                  },
                }}
              >
                {t.mapButton}
              </Button>

              <Burger opened={opened} onClick={toggle} hiddenFrom="lg" />
            </Group>
          </Group>
        </Container>
      </Box>

      <Drawer
        opened={opened && !isDesktop}
        onClose={close}
        position="right"
        title={t.drawerTitle}
        padding="lg"
        size="100%"
        styles={{
          header: {
            minHeight: 76,
            borderBottom: `1px solid ${palette.border}`,
            background: isDark ? "#160f0a" : "#fff8ea",
          },
          content: {
            background: isDark ? "#0f0b08" : "#fff8ea",
          },
          title: {
            fontWeight: 900,
            color: palette.text,
          },
          close: {
            color: palette.text,
          },
        }}
      >
        <Stack pt="md" gap="md">
          <SegmentedControl
            value={lang}
            onChange={(value) => setLang(value as Language)}
            data={[
              { label: "MN", value: "mn" },
              { label: "EN", value: "en" },
            ]}
            color="orange"
            fullWidth
          />

          {t.navItems.map((item) => (
            <Button
              key={item.id}
              variant="subtle"
              color="orange"
              justify="space-between"
              rightSection={<IconChevronRight size={16} />}
              onClick={() => handleScroll(item.id)}
              fullWidth
              size="md"
            >
              {item.label}
            </Button>
          ))}

          <Box
            style={{
              height: 1,
              background: palette.border,
              margin: "8px 0",
            }}
          />

          <Button
            component="a"
            href="https://www.facebook.com/amarbayasgalanthiid"
            target="_blank"
            color="blue"
            leftSection={<IconBrandFacebook size={18} />}
            fullWidth
          >
            {t.facebookButton}
          </Button>

          <Button
            component="a"
            href="https://www.google.com/maps/search/?api=1&query=Amarbayasgalant+Monastery"
            target="_blank"
            color="orange"
            rightSection={<IconArrowUpRight size={16} />}
            fullWidth
          >
            {t.mapButton}
          </Button>
        </Stack>
      </Drawer>
    </>
  );
}
