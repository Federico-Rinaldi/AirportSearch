'use client';

import Link from 'next/link';
import { IconBrandGithub, IconBrandInstagram, IconBrandMastodon } from '@tabler/icons-react';
import { ActionIcon, Anchor, Group, Text } from '@mantine/core';
import classes from './Footer.module.css';

const links = [
  { link: '/contacts', label: 'Contact' },
  { link: '/privacy', label: 'Privacy' },
  { link: 'https://federicorinaldi.dev/blog/', label: 'Blog' },
];

const Footer = () => {
  const items = links.map((link) => (
    <Anchor
      c="dimmed"
      key={link.label}
      href={link.link}
      lh={1}
      //onClick={(event) => event.preventDefault()}
      size="sm"
    >
      {link.label}
    </Anchor>
  ));

  return (
    <div className={classes.footer}>
      <div className={classes.inner}>
        <Text c="dimmed" size="sm">
          <strong>AirportSearch 1.0_beta</strong>
        </Text>

        <Group className={classes.links}>{items}</Group>

        <Group gap="xs" justify="flex-end" wrap="nowrap">
          <ActionIcon size="lg" variant="default" radius="xl">
            <Link href="https://mastodon.uno/@FedeRinaldi83" target="_blank">
              <IconBrandMastodon size={18} stroke={1.5} />
            </Link>
          </ActionIcon>
          <ActionIcon size="lg" variant="default" radius="xl">
            <Link href="https://github.com/Federico-Rinaldi" target="_blank">
              <IconBrandGithub size={18} stroke={1.5} />
            </Link>
          </ActionIcon>
          <ActionIcon size="lg" variant="default" radius="xl">
            <Link href="https://www.instagram.com/federicorinaldi.dev/" target="_blank">
              <IconBrandInstagram size={18} stroke={1.5} />
            </Link>
          </ActionIcon>
        </Group>
      </div>
    </div>
  );
};

export default Footer;
