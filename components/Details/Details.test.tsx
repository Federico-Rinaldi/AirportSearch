import { render, screen, fireEvent } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import { useAtom } from 'jotai';
import { useWindowScroll } from '@mantine/hooks';


// Mock Jotai
jest.mock('jotai', () => ({
  useAtom: jest.fn(),
  atom: jest.fn(),
}));

// Mock Mantine hooks
const mockScrollTo = jest.fn();
jest.mock('@mantine/hooks', () => {
  const original = jest.requireActual('@mantine/hooks');
  return {
    ...original,
    useWindowScroll: jest.fn(() => [{ y: 0 }, mockScrollTo]),
  };
});

// Mock CardAirport (non ci interessa la logica interna)
jest.mock('../Card/CardAirport', () => {
  return function MockCardAirport({ cardOption }: any) {
    return (
      <div data-testid={`card-${cardOption.card}`}>
        Card {cardOption.card}
      </div>
    );
  };
});
import Details from './Details';

const renderUI = () =>
  render(
    <MantineProvider>
      <Details />
    </MantineProvider>
  );

describe('Details Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('non renderizza nulla se selectedAirportState è null', () => {
    (useAtom as jest.Mock).mockReturnValue([null, jest.fn()]);

    renderUI();

    expect(screen.queryByTestId('card-AIRPORT')).not.toBeInTheDocument();
  });


  test('non mostra il pulsante Scroll to top quando scroll.y = 0', () => {
    (useAtom as jest.Mock).mockReturnValue([{ ident: 'TEST' }, jest.fn()]);
    (useWindowScroll as jest.Mock).mockReturnValue([{ y: 0 }, mockScrollTo]);

    renderUI();

    expect(
      screen.queryByRole('button', { name: /scroll to top/i })
    ).not.toBeInTheDocument();
  });

  test('mostra il pulsante Scroll to top quando scroll.y > 0', () => {
    (useAtom as jest.Mock).mockReturnValue([{ ident: 'TEST' }, jest.fn()]);
    (useWindowScroll as jest.Mock).mockReturnValue([{ y: 200 }, mockScrollTo]);

    renderUI();

    expect(
      screen.getByRole('button', { name: /scroll to top/i })
    ).toBeInTheDocument();
  });

  test('clic sul pulsante Scroll to top chiama scrollTo', () => {
    (useAtom as jest.Mock).mockReturnValue([{ ident: 'TEST' }, jest.fn()]);
    (useWindowScroll as jest.Mock).mockReturnValue([{ y: 200 }, mockScrollTo]);

    renderUI();

    const btn = screen.getByRole('button', { name: /scroll to top/i });
    fireEvent.click(btn);

    expect(mockScrollTo).toHaveBeenCalledWith({ y: 0 });
  });
});