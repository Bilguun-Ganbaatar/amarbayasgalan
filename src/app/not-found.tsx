"use client";

import {
  Badge,
  Box,
  Button,
  Container,
  Group,
  Image,
  Paper,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { IconArrowLeft, IconHome, IconMapPin } from "@tabler/icons-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import classes from "./not-found.module.css";

export default function NotFound() {
  const router = useRouter();

  return (
    <Box className={classes.page}>
      <Box className={classes.bgImage} />
      <Box className={classes.overlay} />
      <Box className={classes.goldGlow} />

      <Container size="lg" className={classes.content}>
        <Paper className={classes.card} radius={32}>
          <Stack align="center" ta="center" gap="lg">
            <Image
              src="/images/amar/logo.png"
              alt="Амарбаясгалант хийд"
              w={92}
              h={92}
              fit="contain"
              className={classes.logo}
              fallbackSrc="/images/amar/placeholder.jpg"
            />

            <Badge color="orange" variant="light" size="lg">
              Хуудас олдсонгүй
            </Badge>

            <Title className={classes.errorCode}>404</Title>

            <Title order={1} className={classes.title}>
              Таны хайсан зам хийдийн жимээс хазайжээ
            </Title>

            <Text className={classes.description}>
              Энэ хуудас устсан, нэр нь өөрчлөгдсөн эсвэл буруу холбоосоор орсон
              байж магадгүй. Нүүр хуудас руу буцаад аяллаа үргэлжлүүлээрэй.
            </Text>

            <Group justify="center" gap="md" className={classes.actions}>
              <Button
                component={Link}
                href="/"
                size="lg"
                radius="xl"
                color="orange"
                leftSection={<IconHome size={18} />}
              >
                Нүүр хуудас
              </Button>

              <Button
                size="lg"
                radius="xl"
                variant="white"
                color="dark"
                leftSection={<IconArrowLeft size={18} />}
                onClick={() => router.back()}
              >
                Буцах
              </Button>
            </Group>

            <Group gap={8} className={classes.location}>
              <IconMapPin size={17} />
              <Text fz="sm">Амарбаясгалант хийд</Text>
            </Group>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
