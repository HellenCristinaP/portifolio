import { screen, render } from '@testing-library/react';
import Carreira from './page';
import { portfolioData } from '@/utils/data/data';

describe('Carreira Page', () => {
  it('renders the page heading and each experience', () => {
    render(<Carreira />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Carreira' })
    ).toBeInTheDocument();

    portfolioData.career.forEach((experience) => {
      expect(
        screen.getByRole('heading', { level: 2, name: experience.role })
      ).toBeInTheDocument();
      expect(
        screen.getByRole('heading', { level: 3, name: experience.company })
      ).toBeInTheDocument();
    });
  });
});