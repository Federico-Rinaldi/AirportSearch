'use client';

import { IconArrowUp } from '@tabler/icons-react';
import { useAtom } from 'jotai';
import { isNull } from 'lodash';
import { Affix, Button, Flex, Transition } from '@mantine/core';
import { useWindowScroll } from '@mantine/hooks';
import CardType from '@/data/card-type.enum';
import { selectedAirportState } from '@/data/store';
import CardAirport from '../Card/CardAirport';

const Details = () => {
  const [data] = useAtom(selectedAirportState);
  const [scroll, scrollTo] = useWindowScroll();

  return !isNull(data) ? (
    <>
      <Flex
        direction={{ base: 'column', sm: 'row' }}
        gap={{ base: 'sm', sm: 'lg' }}
        justify={{ sm: 'center' }}
      >
        <CardAirport cardOption={{ card: CardType.AIRPORT }} />
      </Flex>
      <Flex
        direction={{ base: 'column', sm: 'row' }}
        gap={{ base: 'sm', sm: 'lg' }}
        justify={{ sm: 'center' }}
      >
        <CardAirport cardOption={{ card: CardType.FREQUENCIES }} />
      </Flex>
      <Flex
        direction={{ base: 'column', sm: 'row' }}
        gap={{ base: 'sm', sm: 'lg' }}
        justify={{ sm: 'center' }}
        mt={30}
      >
        <CardAirport cardOption={{ card: CardType.NAVAIDS }} />
      </Flex>
      <Flex
        direction={{ base: 'column', sm: 'row' }}
        gap={{ base: 'sm', sm: 'lg' }}
        justify={{ sm: 'center' }}
      >
        <CardAirport cardOption={{ card: CardType.RUNWAYS }} />
      </Flex>
      <Affix position={{ bottom: 20, right: 20 }}>
        <Transition transition="slide-up" mounted={scroll.y > 0}>
          {(transitionStyles) => (
            <Button
              leftSection={<IconArrowUp size={16} />}
              style={transitionStyles}
              onClick={() => scrollTo({ y: 0 })}
            >
              Scroll to top
            </Button>
          )}
        </Transition>
      </Affix>
    </>
  ) : null;
};

export default Details;
