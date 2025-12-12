'use client';

import { useAtom } from 'jotai';
import { isNull } from 'lodash';
import { Anchor, Badge, Card, Group, Image, Stack, Text } from '@mantine/core';
import { Frequency, Navaid, Runway } from '@/data/airport-data.model';
import CardType from '@/data/card-type.enum';
import { selectedAirportState } from '@/data/store';
import useImageSearch from '@/hooks/ImageSearch';

export interface CardOptions {
  card: CardType;
}

const CardAirport = ({ cardOption }: { cardOption: CardOptions }) => {
  const [data] = useAtom(selectedAirportState);
  const imageUrl: string | null = useImageSearch(cardOption.card);
  const airport = (Array.isArray(data) ? data[0] : data) as any;
  return (
    <Card
      shadow="sm"
      padding="lg"
      radius="md"
      withBorder
      style={{ minWidth: 340, maxWidth: 700, marginTop: 20 }}
    >
      <Card.Section>
        <Image src={imageUrl} height={160} alt="Norway" />
      </Card.Section>
      <Card.Section p="md">
        <Group>
          <Stack align="center">
            {{
              [CardType.AIRPORT]: (
                <>
                  <Group justify="space-between" mt="md" mb="xs">
                    <Text fw={500}>
                      {airport?.name} ({airport?.ident})
                    </Text>
                    <Badge color="pink">large_airport</Badge>
                  </Group>
                  <Group justify="space-between" mt="md" mb="xs">
                    <Text size="sm">
                      LATITUDE: <strong>{airport?.latitude_deg}</strong>
                    </Text>
                    <Text size="sm">
                      LONGITUDE: <strong>{airport?.longitude_deg}</strong>
                    </Text>
                    <Text size="sm">
                      ELEVATION: <strong>{airport?.elevation_ft} ft</strong>
                    </Text>
                    <Text size="sm">
                      SCHEDULED SERVICE: <strong>{airport?.scheduled_service}</strong>
                    </Text>
                  </Group>
                  <Group justify="space-between" mt="md" mb="xs">
                    <Text size="sm">
                      COUNTRY: <strong>{airport?.country?.name}</strong>
                    </Text>
                    <Text size="sm">
                      REGION: <strong>{airport?.region?.name}</strong>
                    </Text>
                    <Text size="sm">
                      Web:{' '}
                      {airport?.home_link ? (
                        <Anchor href={airport?.home_link} target="_blank" title="Official Website">
                          LINK
                        </Anchor>
                      ) : (
                        'Not Available'
                      )}
                    </Text>
                    <Text size="sm">
                      Wikipedia:{' '}
                      <Anchor href={airport?.wikipedia_link} target="_blank" title="Wikipedia Page">
                        LINK
                      </Anchor>
                    </Text>
                  </Group>
                  <Text size="sm" c="dimmed">
                    {airport?.airport_type?.description}
                  </Text>
                </>
              ),
              [CardType.FREQUENCIES]: (
                <>
                  <Stack gap="xs" mt="md" mb="xs">
                    <Group justify="space-between" mt="md" mb="xs">
                      <Badge color="pink">{airport?.ident} Frequencies</Badge>
                    </Group>
                    {airport?.frequencies && airport.frequencies.length > 0 ? (
                      airport.frequencies.map((f: Frequency, idx: number) => (
                        <Group key={idx} justify="space-between" mt="md" mb="xs">
                          <Text size="sm">
                            Type: <strong>{f.type}</strong>
                          </Text>
                          <Text size="sm">
                            Description:{' '}
                            <strong>{!isNull(f.description) ? f.description : 'N.A.'}</strong>
                          </Text>
                          <Text size="sm">
                            MHZ: <strong>{f.frequency_mhz}</strong>
                          </Text>
                        </Group>
                      ))
                    ) : (
                      <Text size="sm" c="dimmed">
                        No frequency data available.
                      </Text>
                    )}
                  </Stack>
                  <Text size="sm" c="dimmed">
                    Assigned radio channels used for air traffic control, ground operations, and
                    communication between pilots and airport services.
                  </Text>
                </>
              ),
              [CardType.NAVAIDS]: (
                <>
                  <Stack gap="xs" mt="md" mb="xs">
                    <Group justify="space-between" mt="md" mb="xs">
                      <Badge color="pink">{airport?.ident} Navaids</Badge>
                    </Group>
                    {airport?.navaids && airport.navaids.length > 0 ? (
                      airport.navaids.map((navaid: Navaid, idx: number) => (
                        <Group key={idx} justify="space-between" mt="md" mb="xs">
                          <Text size="sm">
                            Ident: <strong>{navaid.ident}</strong>
                          </Text>
                          <Text size="sm">
                            Type: <strong>{navaid.type}</strong>
                          </Text>
                          <Text size="sm">
                            KHZ: <strong>{navaid.frequency_khz}</strong>
                          </Text>
                          <Text size="sm">
                            Dme Khz:{' '}
                            <strong>
                              {!isNull(navaid.dme_frequency_khz)
                                ? navaid.dme_frequency_khz
                                : 'N.A.'}
                            </strong>
                          </Text>
                          <Text size="sm">
                            Usage Type: <strong>{navaid.usagetype}</strong>
                          </Text>
                        </Group>
                      ))
                    ) : (
                      <Text size="sm" c="dimmed">
                        No navaid data available.
                      </Text>
                    )}
                  </Stack>
                  <Text size="sm" c="dimmed">
                    Ground-based systems (like ILS, VOR, or NDB) that assist pilots in navigation,
                    approach, and landing.
                  </Text>
                </>
              ),
              [CardType.RUNWAYS]: (
                <>
                  <Stack gap="xs" mt="md" mb="xs">
                    <Group justify="space-between" mt="md" mb="xs">
                      <Badge color="pink">{airport?.ident} Runways</Badge>
                    </Group>
                    {airport?.runways && airport.runways.length > 0 ? (
                      airport.runways.map((runway: Runway, idx: number) => (
                        <Group key={idx} justify="space-between" mt="md" mb="xs" align="center">
                          <Text size="sm">
                            Ident: <strong>{runway.le_ident}</strong>
                          </Text>
                          <Text size="sm">
                            Lighted: <strong>{runway.lighted === 1 ? 'Yes' : 'No'}</strong>
                          </Text>
                          <Text size="sm">
                            Surface: <strong>{runway.surface}</strong>
                          </Text>
                          <Text size="sm">
                            Length: <strong>{runway.length_ft} Ft</strong>
                          </Text>
                          <Text size="sm">
                            Width: <strong>{runway.width_ft} Ft</strong>
                          </Text>
                        </Group>
                      ))
                    ) : (
                      <Text size="sm" c="dimmed">
                        No runway data available.
                      </Text>
                    )}
                  </Stack>
                  <Text size="sm" c="dimmed">
                    Designated strips of land used for aircraft takeoff and landing, identified by
                    numbers based on their magnetic heading.
                  </Text>
                </>
              ),
            }[cardOption.card] || null}
          </Stack>
        </Group>
      </Card.Section>
    </Card>
  );
};

export default CardAirport;
