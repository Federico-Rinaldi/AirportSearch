'use client';

import { IconMoon, IconSun } from '@tabler/icons-react';
import cx from 'clsx';
import { useAtom } from 'jotai';
import {
  ActionIcon,
  Burger,
  Container,
  Drawer,
  Group,
  Stack,
  Text,
  useComputedColorScheme,
  useMantineColorScheme,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { appState } from '@/data/store';
import classes from './Header.module.css';

const links = [
  { link: '/about', label: 'About' },
  { link: '/contacts', label: 'Contact' },
];

const Header = () => {
  const { setColorScheme } = useMantineColorScheme();
  const [opened, { toggle }] = useDisclosure(false);
  const computedColorScheme = useComputedColorScheme('light', { getInitialValueInEffect: true });
  const [getAppState, setAppState] = useAtom(appState);

  const items = links.map((link) => (
    <a
      key={link.label}
      href={link.link}
      className={classes.link}
      data-active={getAppState.pageSelected === link.link || undefined}
      onClick={() => {
        setAppState((currentState) => ({
          ...currentState,
          pageSelected: link.link,
        }));
      }}
    >
      {link.label}
    </a>
  ));

  const menuItems = (
    <Group gap={5} visibleFrom="xs">
      {items}
      <ActionIcon
        onClick={() => setColorScheme(computedColorScheme === 'light' ? 'dark' : 'light')}
        variant="default"
        size="md"
        radius="md"
        aria-label="Toggle color scheme"
      >
        <IconSun className={cx(classes.icon, classes.light)} stroke={1.5} />
        <IconMoon className={cx(classes.icon, classes.dark)} stroke={1.5} />
      </ActionIcon>
    </Group>
  );

  return (
    <header className={classes.header}>
      <Container size="md" className={classes.inner}>
        <Text
          inherit
          variant="gradient"
          component="span"
          gradient={{ from: 'gray.5', to: '#4dabf7' }}
        >
          <a href="/">
            {' '}
            <img src="/images/logo.svg" alt="AirportSearch logo" />
          </a>
        </Text>

        {menuItems}
        <Burger
          opened={opened}
          onClick={toggle}
          hiddenFrom="xs"
          size="sm"
          aria-label="Toggle navigation"
        />
        <Drawer opened={opened} onClose={toggle} padding="md" size="xs" title="Menu">
          <Stack align="center" justify="center" gap="md">
            {items}
          </Stack>
        </Drawer>
      </Container>
    </header>
  );
};

export default Header;
