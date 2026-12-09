import { render, screen } from '@testing-library/react';
import Home from './page';

describe('Home', () => {
  it('renders the introduction and developer role', () => {
    render(<Home />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Hellen Cristina' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Desenvolvedora Front-End')
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Sou estudante de Análise e Desenvolvimento de Sistemas/)
    ).toBeInTheDocument();
  });
});