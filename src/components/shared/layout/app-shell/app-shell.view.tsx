import { AppShell, ActionIcon, Burger, Button, Group, NavLink, Text, Tooltip } from '@mantine/core';
import { IconTextIncrease, IconTextDecrease } from '@tabler/icons-react';
import { Link, useLocation } from 'react-router-dom';
import { useAccessibility } from '@/contexts/accessibility/use-accessibility.hook';
import type { IAppShellViewProps } from './app-shell.model';

export function AppShellView({
  user,
  navLinks,
  mobileNavOpened,
  toggleMobileNav,
  handleSignout,
  children,
}: IAppShellViewProps) {
  const location = useLocation();
  const { fontSize, increaseFontSize, decreaseFontSize } = useAccessibility();

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 240,
        breakpoint: 'sm',
        collapsed: { mobile: !mobileNavOpened },
      }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger
              opened={mobileNavOpened}
              onClick={toggleMobileNav}
              hiddenFrom="sm"
              size="sm"
              aria-label="Abrir menu de navegação"
            />
            <Text fw={700} size="lg" c="blue">
              DriveControl
            </Text>
          </Group>
          <Group gap="xs">
            <Tooltip label="Diminuir fonte (A-)" position="bottom">
              <ActionIcon
                variant="subtle"
                size="md"
                onClick={decreaseFontSize}
                disabled={fontSize === 'small'}
                aria-label="Diminuir tamanho da fonte"
              >
                <IconTextDecrease size={18} />
              </ActionIcon>
            </Tooltip>
            <Tooltip label="Aumentar fonte (A+)" position="bottom">
              <ActionIcon
                variant="subtle"
                size="md"
                onClick={increaseFontSize}
                disabled={fontSize === 'large'}
                aria-label="Aumentar tamanho da fonte"
              >
                <IconTextIncrease size={18} />
              </ActionIcon>
            </Tooltip>
            <Text size="sm" c="dimmed" visibleFrom="xs">
              {user?.name}
            </Text>
            <Button variant="subtle" size="xs" onClick={handleSignout} aria-label="Sair da conta">
              Sair
            </Button>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md" aria-label="Menu principal">
        {navLinks.map((link) => (
          <NavLink
            key={link.href}
            component={Link}
            to={link.href}
            label={link.label}
            active={location.pathname === link.href}
          />
        ))}
      </AppShell.Navbar>

      <AppShell.Main component="main" id="main-content">{children}</AppShell.Main>
    </AppShell>
  );
}
