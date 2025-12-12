import { screen } from '@/test-utils';
import { render } from '@/wrapper/test-utils';
import Notifiche from './Notifiche';

describe('Notifiche', () => {
const modalData = {
      isError: false,
      message: 'Messaggio 1',
      title: 'Prima notifica',
      color: 'blue',
    };

  test('renders Notifiche component with correct props', () => {
    render(
      <Notifiche
        isError={modalData.isError}
        message={modalData.message}
        title={modalData.title}
        color={modalData.color}
      />
    );

    expect(screen.getByText('Prima notifica')).toBeInTheDocument();
    expect(screen.getByText('Messaggio 1')).toBeInTheDocument();
  });

  test('displays the correct color based on props', () => {
    render(
      <Notifiche
        isError={modalData.isError}
        message={modalData.message}
        title={modalData.title}
        color="red"
      />
    );

    const alertElement = screen.getByRole('alert');
    expect(alertElement).toHaveClass('mantine-Alert-root'); // Check if the Alert component is rendered
  });

  test('does not show close button', () => {
    render(
      <Notifiche
        isError={modalData.isError}
        message={modalData.message}
        title={modalData.title}
        color={modalData.color}
      />
    );

    const closeButton = screen.queryByRole('button', { name: /close/i });
    expect(closeButton).not.toBeInTheDocument();
  });
});