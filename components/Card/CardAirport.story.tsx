import type { Meta, StoryObj } from '@storybook/react';
import CardType from '@/data/card-type.enum';
import CardAirport from './CardAirport';

const meta: Meta<typeof CardAirport> = {
  title: 'CardAirport',
  component: CardAirport,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CardAirport>;

export const Default: Story = {
  args: {
    cardOption: { card: CardType.AIRPORT },
  },
};
