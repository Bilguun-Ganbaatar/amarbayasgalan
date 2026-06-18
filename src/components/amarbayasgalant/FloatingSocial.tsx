"use client";

import { ActionIcon, Stack } from "@mantine/core";
import type { SocialLink } from "./data";

type FloatingSocialProps = {
  links: SocialLink[];
};

export function FloatingSocial({ links }: FloatingSocialProps) {
  return (
    <Stack
      gap="xs"
      visibleFrom="md"
      style={{
        position: "fixed",
        right: 18,
        top: "42%",
        zIndex: 90,
      }}
    >
      {links.map((link) => {
        const Icon = link.icon;
        const isHash = link.href.startsWith("#");

        return (
          <ActionIcon
            key={link.label}
            component="a"
            href={link.href}
            target={isHash ? undefined : "_blank"}
            rel={isHash ? undefined : "noopener noreferrer"}
            size="lg"
            radius="xl"
            aria-label={link.label}
            styles={{
              root: {
                background: link.color,
                color: "white",
              },
            }}
          >
            <Icon size={22} />
          </ActionIcon>
        );
      })}
    </Stack>
  );
}
