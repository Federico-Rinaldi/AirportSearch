import {
  IconAt,
  IconBrandGithub,
  IconBrandMastodon,
  IconBrandMatrix,
  IconBrandTelegram,
} from '@tabler/icons-react';
import { Container, List, ListItem, Stack, Text, ThemeIcon, Title } from '@mantine/core';

const Contacts = () => {
  return (
    <Container size="md">
      <Stack align="center">
        <Title ta="center" mt={5}>
          Contact
          <Text
            inherit
            variant="gradient"
            component="span"
            gradient={{ from: 'gray.5', to: '#4dabf7' }}
          >
            Us
          </Text>
        </Title>
        <Text c="dimmed" ta="center" size="lg" maw={580} mx="auto" mt="xl">
          <strong>Thank you for reaching out.</strong>
          We appreciate your interest and will get back to you as soon as possible. For your
          convenience, you can contact us through any of the channels listed below.{' '}
        </Text>
        <List
          spacing="xs"
          size="sm"
          center
          icon={
            <ThemeIcon color="blue" size={24} radius="xl">
              <IconBrandMatrix size={16} />
            </ThemeIcon>
          }
        >
          <ListItem>Matrix Messenger: @federicorinaldi:matrix.org</ListItem>
          <ListItem
            icon={
              <ThemeIcon color="blue" size={24} radius="xl">
                <IconBrandTelegram size={16} />
              </ThemeIcon>
            }
          >
            Telegram: @FedeRinaldi83{' '}
          </ListItem>
          <ListItem
            icon={
              <ThemeIcon color="blue" size={24} radius="xl">
                <IconBrandMastodon size={16} />
              </ThemeIcon>
            }
          >
            Mastodon: @FedeRinaldi83{' '}
          </ListItem>
          <ListItem
            icon={
              <ThemeIcon color="blue" size={24} radius="xl">
                <IconBrandGithub size={16} />
              </ThemeIcon>
            }
          >
            GitHub: https://github.com/Federico-Rinaldi{' '}
          </ListItem>
          <ListItem
            icon={
              <ThemeIcon color="blue" size={24} radius="xl">
                <IconAt size={16} />
              </ThemeIcon>
            }
          >
            Email: federico [at] federicorinaldi [dot] dev{' '}
          </ListItem>
        </List>
      </Stack>
    </Container>
  );
};

export default Contacts;
