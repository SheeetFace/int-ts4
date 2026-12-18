import { ActionIcon, Box, Group, Text, ThemeIcon, Title, Tooltip } from '@mantine/core';
import { IconSettings, IconSwords } from '@tabler/icons-react';

type HeaderProps = {
  onOpenSettings: () => void;
};

export function Header({ onOpenSettings }: HeaderProps) {
  return (
    <Box
      component="header"
      top={0}
      style={{background: 'var(--mantine-color-dark-9)'}}
    >
      <Group justify="space-between" px="md" py="sm" maw={1200} mx="auto">
        <Group gap="sm">
          <ThemeIcon variant="gradient" size="lg" radius="md">
            <IconSwords size={20} />
          </ThemeIcon>
          <div>
            <Title size="h4">TS4</Title>
            <Text size="xs" c="dimmed">rock / paper / scissors +</Text>
          </div>
        </Group>

        <Tooltip label="Settings" withArrow openDelay={300}>
          <ActionIcon variant="default" size="lg" radius="md" onClick={onOpenSettings} aria-label="Open settings">
            <IconSettings size={20} />
          </ActionIcon>
        </Tooltip>
      </Group>
    </Box>
  );
}