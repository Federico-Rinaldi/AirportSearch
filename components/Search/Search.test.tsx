import { fireEvent, screen } from '@testing-library/react';

import '@testing-library/jest-dom';

import { render } from '@/wrapper/test-utils';
import Search from './Search';

describe('Search component', () => {
  beforeEach(() => {
    render(<Search />);
  });

  it('renders the search input', () => {
    const inputElement = screen.getByPlaceholderText(/Search airports by city or ICAO code/i);
    expect(inputElement).toBeInTheDocument();
  });

  it('updates input value on user typing', () => {
    const inputElement = screen.getByPlaceholderText(/Search airports by city or ICAO code/i);
    fireEvent.change(inputElement, { target: { value: 'JFK' } });
    expect(inputElement).toHaveValue('JFK');
  });
});
