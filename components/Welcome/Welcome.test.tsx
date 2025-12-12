import { screen } from '@/test-utils';
import { render } from '@/wrapper/test-utils';
import { Welcome } from './Welcome';

describe('Welcome component', () => {
  beforeEach(() => {
    render(<Welcome />);
  });

  it('renders the welcome message', () => {
    const welcomeText = screen.getByText(/Welcome to AirportSearch/i);
    expect(welcomeText).toBeInTheDocument();
  });

  it('applies correct styling classes to title', () => {
    const titleElement = screen.getByRole('heading');
    expect(titleElement).toHaveClass('title');
  });
});
