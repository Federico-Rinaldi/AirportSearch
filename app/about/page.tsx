import { Container, List, ListItem, Stack, Text, Title } from '@mantine/core';

const about = () => {
  return (
    <Container size="md" py="xs">
      <Stack gap="lg">
        <Title order={1} ta="center" mt={2}>
          About
          <Text
            inherit
            variant="gradient"
            component="span"
            gradient={{ from: 'gray.5', to: '#4dabf7' }}
          >
            AirportSearch
          </Text>
        </Title>

        <Text>
          <strong>AirportSearch</strong> is a high-performance platform built to help users quickly
          find accurate airport information from anywhere in the world. Designed for aviation
          enthusiasts, flight simulation hobbyists, pilots-in-training, and curious travelers,
          AirportSearch makes it easy to explore global airport data by simply entering a{' '}
          <strong>city name</strong>, <strong>airport name</strong>, or <strong>ICAO code</strong>.
        </Text>

        <Text>
          Our mission is to make airport research <strong>fast</strong>, <strong>intuitive</strong>,
          and <strong>reliable</strong>. Whether you’re preparing a virtual flight, studying
          aviation operations, or exploring airports around the world, AirportSearch provides
          instant access to the information that matters.
        </Text>

        <Title order={2}>What You Can Find</Title>
        <List spacing="sm" size="md">
          <ListItem>Airport geographic location</ListItem>
          <ListItem>Runway details and specifications</ListItem>
          <ListItem>Operational communication frequencies</ListItem>
          <ListItem>Navigation aids (NAVAIDs)</ListItem>
          <ListItem>Real-time METAR weather reports</ListItem>
          <ListItem>ICAO and IATA identifiers</ListItem>
          <ListItem>Nearby city references</ListItem>
        </List>

        <Text>
          With a clean interface and extremely fast search performance, AirportSearch allows you to
          access key airport details in seconds — with no registrations, no tracking, and no ads.
        </Text>

        <Title order={2}>Who It’s Built For</Title>
        <List spacing="sm" size="md">
          <ListItem>Flight simulator enthusiasts</ListItem>
          <ListItem>Aviation students and pilot trainees</ListItem>
          <ListItem>Pilots researching airport information</ListItem>
          <ListItem>Travelers exploring airports worldwide</ListItem>
        </List>

        <Title order={2}>Open-Source Frontend, Private Database</Title>
        <Text>
          AirportSearch uses a hybrid structure: the frontend is completely{' '}
          <strong>open-source</strong> and available on GitHub, while the private backend database
          ensures performance, reliability, and long-term data integrity.
        </Text>

        <Title order={2}>Privacy-Focused</Title>
        <Text>
          AirportSearch does not require user accounts, does not collect personal data, and does not
          track user activity. Our platform is dedicated solely to delivering accurate and
          accessible airport information.
        </Text>

        <Title order={2}>Why Choose AirportSearch?</Title>
        <List spacing="sm" size="md">
          <ListItem>Ultra-fast airport search by city, name, or ICAO code</ListItem>
          <ListItem>Clean, distraction-free interface</ListItem>
          <ListItem>Reliable and structured aviation data</ListItem>
          <ListItem>Perfect for flight simulation and training</ListItem>
          <ListItem>No sign-ups, no tracking, no friction</ListItem>
        </List>

        <Text>
          Thank you for choosing AirportSearch as your trusted resource for global airport
          information. Whether you’re planning a flight, enhancing your simulation experience, or
          exploring aviation data, your next airport is only one search away.
        </Text>
      </Stack>
    </Container>
  );
};

export default about;
