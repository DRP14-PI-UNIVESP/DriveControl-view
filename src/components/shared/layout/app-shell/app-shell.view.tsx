import { AppShell, Burger, Button, Group, NavLink, Text } from '@mantine/core';
import { Link, useLocation } from 'react-router-dom';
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
            />
            <Text fw={700} size="lg" c="blue">
              DriveControl
            </Text>
          </Group>
          <Group>
            <Text size="sm" c="dimmed">
              {user?.name}
            </Text>
            <Button variant="subtle" size="xs" onClick={handleSignout}>
              Sair
            </Button>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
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

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}
