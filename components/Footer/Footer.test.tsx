import { screen } from '@testing-library/react';
import { render } from '@/wrapper/test-utils';
import Footer from './Footer';

describe('Footer component', () => {
  it('renders social media icons', () => {
    render(<Footer />);

    // Check if social media icons are rendered
    const socialButtons = screen.getAllByRole('button');
    expect(socialButtons).toHaveLength(3); // Twitter, YouTube, Instagram
  });
});
