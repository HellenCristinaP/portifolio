import { render, screen } from '@testing-library/react';
import Contato from './page';

describe('Contato', () => {
  it('renders the contact form and message controls', () => {
    render(<Contato />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Contato' })
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Sua mensagem:')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Enviar' })
    ).toBeInTheDocument();
  });
});
