import { render, screen } from '@testing-library/react';
import Escolaridade from './page';
import { portfolioData } from '@/utils/data/data';

describe('Escolaridade', () => {
  it('renders each education entry and certificate', () => {
    render(<Escolaridade />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Escolaridade' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Certificados' })
    ).toBeInTheDocument();

    portfolioData.education.forEach((education) => {
      expect(
        screen.getByRole('heading', { level: 2, name: education.degree })
      ).toBeInTheDocument();
      expect(screen.getByText(education.institution)).toBeInTheDocument();
    });

    portfolioData.certifications.forEach((certificate) => {
      expect(
        screen.getByRole('heading', { level: 3, name: certificate.name })
      ).toBeInTheDocument();
      expect(
        screen.getByRole('img', {
          name: `Certificado de ${certificate.name}`,
        })
      ).toBeInTheDocument();
    });
  });
});
