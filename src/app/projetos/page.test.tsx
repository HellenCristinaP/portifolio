import { render, screen } from '@testing-library/react';
import Projetos from './page';
import { portfolioData } from '@/utils/data/data';

describe('Projetos', () => {
  it('renders each project and its repository link', async () => {
    render(await Projetos());

    expect(
      screen.getByRole('heading', { level: 1, name: 'Projetos' })
    ).toBeInTheDocument();

    const repositoryLinks = screen.getAllByRole('link', { name: 'Ver código' });
    expect(repositoryLinks).toHaveLength(portfolioData.projects.length);

    portfolioData.projects.forEach((project, index) => {
      const title =
        project.title.charAt(0).toUpperCase() + project.title.slice(1);

      expect(
        screen.getByRole('heading', { level: 2, name: title })
      ).toBeInTheDocument();
      expect(repositoryLinks[index]).toHaveAttribute('href', project.repoUrl);
    });
  });
});