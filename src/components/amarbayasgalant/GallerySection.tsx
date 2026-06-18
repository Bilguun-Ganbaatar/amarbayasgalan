"use client";

import { Box, Button, Card, Container, Group, Image, SimpleGrid, Text, Title } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { IconCamera } from "@tabler/icons-react";
import type { AmarPalette } from "./AmarbayasgalantPage";
import type { SiteContent } from "./data";

type GallerySectionProps = {
  palette: AmarPalette;
  t: SiteContent;
};

export function GallerySection({ palette, t }: GallerySectionProps) {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <Box component="section" id="gallery" py={90} style={{ scrollMarginTop: 90, background: palette.section }}>
      <Container size="lg">
        <Group justify="space-between" align="end" mb={36}>
          <Box>
            <Text c="orange" fw={800} fz="sm" tt="uppercase">
              {t.gallerySection.badge}
            </Text>
            <Title order={2} fz={isMobile ? 34 : 48} mt="sm">
              {t.gallerySection.title}
            </Title>
          </Box>

          <Button visibleFrom="md" variant="light" color="orange" radius="xl" leftSection={<IconCamera size={18} />}>
            {t.gallerySection.moreButton}
          </Button>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg">
          {t.gallerySection.items.map((item) => (
            <Card
              key={item.title}
              radius="xl"
              p="xs"
              withBorder
              style={{ background: palette.card, borderColor: palette.border }}
            >
              <Card.Section>
                <Image src={item.src} alt={item.title} h={260} fit="cover" fallbackSrc="/images/amar/placeholder.jpg" />
              </Card.Section>

              <Box p="md">
                <Text fw={900}>{item.title}</Text>
                <Text fz="sm" c={palette.muted} mt={4}>
                  {item.desc}
                </Text>
              </Box>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
