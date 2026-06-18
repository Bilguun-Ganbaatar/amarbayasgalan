"use client";

import { Box, Container, Group, Image, Text } from "@mantine/core";
import type { AmarPalette } from "./AmarbayasgalantPage";
import type { SiteContent } from "./data";

type FooterProps = {
  isDark: boolean;
  palette: AmarPalette;
  t: SiteContent;
};

export function Footer({ isDark, palette, t }: FooterProps) {
  return (
    <Box py={34} style={{ background: isDark ? "#090706" : "#2b1a12" }}>
      <Container size="lg">
        <Group justify="space-between" align="center">
          <Group gap="sm">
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
                border: `1px solid ${palette.border}`,
              }}
            >
              <Image src="/images/amar/logo.png" alt={t.logoAlt} w={48} h={48} fit="contain" />
            </Box>

            <Box>
              <Text c="white" fw={800} fz={17} lh={1.1}>
                {t.siteName}
              </Text>
              <Text c="rgba(255,255,255,0.56)" fz="sm" mt={4}>
                {t.siteSubtitle}
              </Text>
            </Box>
          </Group>

          <Text c="rgba(255,255,255,0.56)" fz="sm" ta="right" visibleFrom="sm">
            {t.footerTagline}
          </Text>
        </Group>
      </Container>
    </Box>
  );
}
