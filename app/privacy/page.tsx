import { Container, List, ListItem, Stack, Text, Title } from '@mantine/core';

const privacy = () => {
  return (
    <Container size="md">
      <Stack align="center">
        <Title ta="center" mt={2}>
          Privacy
          <Text
            inherit
            variant="gradient"
            component="span"
            gradient={{ from: 'gray.5', to: '#4dabf7' }}
          >
            Policy
          </Text>
        </Title>
        <Text c="dimmed" ta="center" size="lg" maw={580} mx="auto" mt="xl">
          <strong>Last Updated: 07-12-2025</strong>
        </Text>
        <Text lineClamp={5}>
          This Privacy Policy describes how we handle information when you use our website, which
          allows users to search a private airport database by city name, ICAO code, and other
          airport-related criteria. The service is primarily designed for flight simulation
          enthusiasts and is offered free of charge. The frontend codebase is open-source and
          publicly available on GitHub, while the database and backend infrastructure remain
          private. By accessing or using this website, you agree to the terms described in this
          Privacy Policy.{' '}
        </Text>
        <Text c="dimmed" ta="center" size="lg" maw={580} mx="auto" mt="xl">
          <strong>1. Information We Do Not Collect</strong>
        </Text>
        <Text lineClamp={5}>
          We do <strong>not</strong> collect, store, or process any personally identifiable
          information (PII) from users. Specifically:
          <List>
            <ListItem>We do not require or offer user registration.</ListItem>
            <ListItem>
              We do not collect names, emails, phone numbers, or any other profile information.
            </ListItem>
            <ListItem>We do not log or associate search queries with user identities.</ListItem>
          </List>
          Your use of the website is completely anonymous.
        </Text>
        <Text c="dimmed" ta="center" size="lg" maw={580} mx="auto" mt="xl">
          <strong>2. Information Automatically Processed</strong>
        </Text>
        <Text lineClamp={5}>
          To deliver core functionality, the website may temporarily process standard technical
          information such as:
          <List>
            <ListItem>Browser type and version</ListItem>
            <ListItem>Device type</ListItem>
            <ListItem>
              Basic server logs necessary for security and performance (e.g., IP address* only for
              transient system-level operations)
            </ListItem>
            <ListItem>
              Such data, if processed, is retained only momentarily in volatile logs and is not used
              to identify individuals or create user profiles.
            </ListItem>
          </List>
          We do not use cookies for tracking, marketing, or analytics purposes.
        </Text>
        <Text c="dimmed" ta="center" size="lg" maw={580} mx="auto" mt="xl">
          <strong>3. Search Queries</strong>
        </Text>
        <Text lineClamp={5}>
          When you access the search feature—by city name, ICAO code, or any other filter—we process
          your query solely to return relevant airport information from our private database.
          <List>
            <ListItem>Search queries are not stored, profiled, or linked to any user.</ListItem>
            <ListItem>
              Queries are processed in real time and discarded immediately afterward.
            </ListItem>
          </List>
        </Text>
        <Text c="dimmed" ta="center" size="lg" maw={580} mx="auto" mt="xl">
          <strong>4. Open-Source Code</strong>
        </Text>
        <Text lineClamp={5}>
          The frontend portion of this project is open-source and available on GitHub. However:
          <List>
            <ListItem>
              The open-source code contains <strong>no user-tracking mechanisms</strong>
            </ListItem>
            <ListItem>
              The private database and backend systems are{' '}
              <strong>not part of the public repository</strong>
            </ListItem>
          </List>
          Users may inspect the source code to understand how the interface handles data.
        </Text>
        <Text c="dimmed" ta="center" size="lg" maw={580} mx="auto" mt="xl">
          <strong>5. Third-Party Services</strong>
        </Text>
        <Text lineClamp={5}>
          As of now, we do not integrate any third-party analytics, advertising networks, or
          tracking tools. If any external service is introduced in the future, this Privacy Policy
          will be updated accordingly.
        </Text>
        <Text c="dimmed" ta="center" size="lg" maw={580} mx="auto" mt="xl">
          <strong>6. Data Sharing</strong>
        </Text>
        <Text lineClamp={5}>
          Since we do not collect user data, we do not share, sell, or disclose user information to
          third parties.
        </Text>
        <Text c="dimmed" ta="center" size="lg" maw={580} mx="auto" mt="xl">
          <strong>7. Security</strong>
        </Text>
        <Text lineClamp={5}>
          Even though we do not store user data, we maintain industry-standard security practices to
          ensure the integrity and availability of our service. This includes protecting our private
          airport database and backend infrastructure against unauthorized access.
        </Text>
        <Text c="dimmed" ta="center" size="lg" maw={580} mx="auto" mt="xl">
          <strong>8. Children’s Privacy</strong>
        </Text>
        <Text lineClamp={5}>
          This website is not directed toward children under 13 years of age. However, as no
          identifiable data is collected, there are no additional risks for minors accessing the
          site.
        </Text>
        <Text c="dimmed" ta="center" size="lg" maw={580} mx="auto" mt="xl">
          <strong>9. Changes to This Privacy Policy</strong>
        </Text>
        <Text lineClamp={5}>
          We may update this Privacy Policy from time to time to reflect changes in our service or
          legal obligations. The “Last Updated” date at the top of the document will always indicate
          the most recent version. Your continued use of the website constitutes acceptance of any
          revised terms.
        </Text>
        <Text c="dimmed" ta="center" size="lg" maw={580} mx="auto" mt="xl">
          <strong>10. Contact</strong>
        </Text>
        <Text lineClamp={5}>
          If you have questions or need further information about this Privacy Policy, you can reach
          us through the contact methods provided on our website.
        </Text>
      </Stack>
    </Container>
  );
};

export default privacy;
