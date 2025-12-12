'use client';

import { Flex, Text, Title } from '@mantine/core';
import Search from '../Search/Search';
import classes from './Welcome.module.css';

export function Welcome() {
  return (
    <>
      <Title className={classes.title} ta="center" mt={100}>
        Welcome to{' '}
        <Text
          inherit
          variant="gradient"
          component="span"
          gradient={{ from: 'gray.5', to: '#4dabf7' }}
        >
          AirportSearch
        </Text>
      </Title>
      <Text c="dimmed" ta="center" size="lg" maw={580} mx="auto" mt="xl">
        <strong>Welcome to AirportSearch</strong> - your global gateway to airport data. Easily find
        airports worldwide by city or ICAO code and access comprehensive information, including
        location, runways, frequencies, navigation aids, and real-time METAR weather reports.
        Whether you’re a pilot, enthusiast, or traveler - everything you need is just a search
        away.{' '}
      </Text>
      <Flex direction="column" align="center" justify="center" mt={50} mb={100} gap="md" w="100%">
        {/* <Button
          variant="gradient"
          gradient={{ from: 'gray.5', to: '#4dabf7' }}
          size="xl"
          className={classes.control}
          mt={40}
          ta="center"
        >
          Get started
        </Button> */}
        <Search w="60%" />
      </Flex>
    </>
  );
}
