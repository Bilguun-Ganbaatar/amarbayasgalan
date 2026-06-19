"use client";

import {
  Badge,
  Container,
  Box,
  Button,
  Divider,
  Grid,
  Group,
  Paper,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { IconBrandFacebook } from "@tabler/icons-react";
import type { SiteContent } from "./data";

type ContactSectionProps = {
  t: SiteContent;
};

export function ContactSection({ t }: ContactSectionProps) {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <Box
      component="section"
      id="contact"
      py={90}
      style={{
        scrollMarginTop: 90,
        background:
          "linear-gradient(135deg, rgba(43,26,18,1), rgba(143,47,31,1))",
        color: "white",
      }}
    >
      <Container size="lg">
        <Grid align="center" gutter={50}>
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Stack>
              <Badge color="orange" variant="light" w="fit-content">
                {t.contact.badge}
              </Badge>

              <Title order={2} fz={isMobile ? 29 : 58} lh={1}>
                {t.contact.title}
              </Title>

              <Text c="rgba(255,255,255,0.78)" fz={18} maw={720}>
                {t.contact.description}
              </Text>

              <Group>
                <Button
                  component="a"
                  href="https://www.facebook.com/amarbayasgalanthiid"
                  target="_blank"
                  rel="noopener noreferrer"
                  size="lg"
                  radius="xl"
                  color="blue"
                  leftSection={<IconBrandFacebook size={20} />}
                >
                  {t.contact.facebookButton}
                </Button>

                <Button
                  component="a"
                  href="tel:99085577"
                  size="lg"
                  radius="xl"
                  variant="white"
                  color="dark"
                >
                  {t.contact.phoneButton}
                </Button>
              </Group>
            </Stack>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 5 }}>
            <Paper
              p="xl"
              radius="xl"
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.18)",
                backdropFilter: "blur(16px)",
              }}
            >
              <Stack>
                {t.contact.items.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <Box key={item.title}>
                      <Group>
                        <ThemeIcon color="orange" variant="light" radius="xl">
                          <Icon size={20} />
                        </ThemeIcon>
                        <Box>
                          <Text fw={900}>{item.title}</Text>
                          <Text c="rgba(255,255,255,0.7)" fz="sm">
                            {item.text}
                          </Text>
                        </Box>
                      </Group>
                      {index !== t.contact.items.length - 1 ? (
                        <Divider color="rgba(255,255,255,0.18)" mt="md" />
                      ) : null}
                    </Box>
                  );
                })}
              </Stack>
            </Paper>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}
