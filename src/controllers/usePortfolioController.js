import { useState, useMemo } from 'react';
import { portfolioProjects, portfolioCategories } from '../data/portfolioData';

/**
 * Controller hook for Portfolio filtering, search, and detail modal state.
 */
export function usePortfolioController() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    return portfolioProjects.filter((project) => {
      const matchesCategory =
        activeCategory === 'All' || project.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.client.toLowerCase().includes(q) ||
        project.tech.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return {
    categories: portfolioCategories,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    filteredProjects,
    selectedProject,
    openProject: (project) => setSelectedProject(project),
    closeProject: () => setSelectedProject(null),
  };
}
