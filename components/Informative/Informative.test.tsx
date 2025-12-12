import { render, screen, fireEvent } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import Informative from './Informative';
import { useAtom } from 'jotai';

// Mock Jotai
jest.mock('jotai', () => ({
  useAtom: jest.fn(),
  atom: jest.fn(),
}));


// Mock useDisclosure
const mockOpen = jest.fn();
const mockClose = jest.fn();
jest.mock('@mantine/hooks', () => {
  const original = jest.requireActual('@mantine/hooks');
  return {
    ...original,
    useDisclosure: jest.fn(() => [false, { open: mockOpen, close: mockClose }]),
  };
});

// Mock Notifiche component
jest.mock('@/components/Notifiche/Notifiche', () => () => (
  <div data-testid="notifiche">Notifiche</div>
));

// helper per renderizzare con Mantine
const renderWithProviders = (ui: React.ReactNode) =>
  render(<MantineProvider>{ui}</MantineProvider>);


describe('Informative Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('non mostra il Modal quando isModalOpen = false', () => {
    (useAtom as jest.Mock).mockReturnValue([
      { isModalOpen: false, modalData: {} },
      jest.fn(),
    ]);

    renderWithProviders(<Informative />);

    const modal = screen.queryByText('Notifiche');
    expect(modal).not.toBeInTheDocument();
  });

  test('mostra il Modal quando isModalOpen = true', () => {
    (useAtom as jest.Mock).mockReturnValue([
      { isModalOpen: true, modalData: {} },
      jest.fn(),
    ]);

    renderWithProviders(<Informative />);

    expect(screen.getByText('Notifiche')).toBeInTheDocument();
  });

});