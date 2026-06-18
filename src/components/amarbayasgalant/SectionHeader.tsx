"use client";

import { Badge, Stack, Text, Title } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import type { AmarPalette } from "./AmarbayasgalantPage";

type SectionHeaderProps = {
  badge: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  palette: AmarPalette;
};

export function SectionHeader({
  badge,
  title,
  description,
  align = "center",
  palette,
}: SectionHeaderProps) {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <Stack align={align === "center" ? "center" : "flex-start"} ta={align} mb={44}>
      <Badge color="orange" variant="light">
        {badge}
      </Badge>

      <Title order={2} fz={isMobile ? 34 : 48} lh={1.05} maw={820}>
        {title}
      </Title>

      {description ? (
        <Text c={palette.muted} fz={18} maw={760} lh={1.7}>
          {description}
        </Text>
      ) : null}
    </Stack>
  );
}
