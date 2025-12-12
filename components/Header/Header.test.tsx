import { fireEvent, screen } from '@testing-library/react';
import { render } from '@/wrapper/test-utils';
import Header from './Header';

describe('Header component', () => {
  it('renders all navigation links', () => {
    render(<Header />);

    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('sets active link when clicked', () => {
    render(<Header />);

    const aboutLink = screen.getByText('About');
    const contactLink = screen.getByText('Contact');

    fireEvent.click(contactLink);
    expect(contactLink.getAttribute('data-active')).toBeTruthy();
    expect(aboutLink.getAttribute('data-active')).toBeFalsy();

    fireEvent.click(aboutLink);
    expect(aboutLink.getAttribute('data-active')).toBeTruthy();
    expect(contactLink.getAttribute('data-active')).toBeFalsy();
  });

});
