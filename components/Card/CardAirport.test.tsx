// components/Card/CardAirport.test.tsx
import { render, screen } from '@testing-library/react';
import { useAtom } from 'jotai';
import CardAirport from './CardAirport';
import CardType from '@/data/card-type.enum';

// Mock dell'hook useImageSearch
import useImageSearch from '@/hooks/ImageSearch';
import { MantineProvider } from '@mantine/core';
jest.mock('@/hooks/ImageSearch');

const mockAirport = {
  name: 'Test Airport',
  ident: 'TST',
  latitude_deg: 12.34,
  longitude_deg: 56.78,
  elevation_ft: 100,
  scheduled_service: 'yes',
  country: { name: 'Testland' },
  region: { name: 'Test Region' },
  home_link: 'https://example.com',
  wikipedia_link: 'https://wikipedia.org',
  airport_type: { description: 'Large airport' },
  frequencies: [],
  navaids: [],
  runways: [],
};

// Mock di Jotai useAtom
jest.mock('jotai', () => ({
  useAtom: jest.fn(),
  atom: jest.fn(),
}));

const renderWithMantine = (ui: React.ReactNode) =>
  render(<MantineProvider>{ui}</MantineProvider>);


describe('CardAirport', () => {


  beforeEach(() => {
    (useAtom as jest.Mock).mockReturnValue([[mockAirport], jest.fn()]);
    (useImageSearch as jest.Mock).mockReturnValue('https://plus.unsplash.com/premium_vector-1683133212439-d842c96fe332?q=80&w=3484&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
  });

  it('renders airport card correctly', () => {
    renderWithMantine(<CardAirport cardOption={{ card: CardType.AIRPORT }}/>);
    expect(screen.getByText(/Test Airport \(TST\)/)).toBeInTheDocument();
    expect(screen.getByText(/LATITUDE:/)).toBeInTheDocument();
    expect(screen.getByText(/LONGITUDE:/)).toBeInTheDocument();
    expect(screen.getByText(/ELEVATION:/)).toBeInTheDocument();
    expect(screen.getByText(/SCHEDULED SERVICE:/)).toBeInTheDocument();
    expect(screen.getByText(/COUNTRY:/)).toBeInTheDocument();
    expect(screen.getByText(/REGION:/)).toBeInTheDocument();
    expect(screen.getByText(/Large airport/)).toBeInTheDocument();

    const img = screen.getByRole('img') as HTMLImageElement;
    expect(img.src).toBe('https://plus.unsplash.com/premium_vector-1683133212439-d842c96fe332?q=80&w=3484&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
  });

  it('renders frequencies card with no data', () => {
    renderWithMantine(<CardAirport cardOption={{ card: CardType.FREQUENCIES }}/>);
    expect(screen.getByText(/No frequency data available/)).toBeInTheDocument();
  });

  it('renders navaids card with no data', () => {
    renderWithMantine(<CardAirport cardOption={{ card: CardType.NAVAIDS }}/>);
    expect(screen.getByText(/No navaid data available/)).toBeInTheDocument();
  });

  it('renders runways card with no data', () => {
    renderWithMantine(<CardAirport cardOption={{ card: CardType.RUNWAYS }}/>);
    expect(screen.getByText(/No runway data available/)).toBeInTheDocument();
  });
});