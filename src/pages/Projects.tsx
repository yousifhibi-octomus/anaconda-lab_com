import React, { useState, useEffect } from 'react';
import { dataService } from '../services/DataService';
import ProjectItem from '../components/ProjectItem';
import PageHeader from '../components/PageHeader';
import { EmptyState } from '../components/EmptyState';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    const refresh = async () => {
      await dataService.init();
      const all = dataService.getProjects();
      setProjects(filter === 'All' ? all : all.filter(p => (p.category || '').includes(filter)));
    };
    refresh();
    
    // Check again in 500ms in case init is still running
    const timer = setTimeout(refresh, 500);
    return () => clearTimeout(timer);
  }, [filter]);

  return (
    <main className="internal-content">
      <div className="cesis_content_container py-[15px]">
        <PageHeader 
          subtitle="Portfolio" 
          title="Projects"
          description="A selection of our latest works in computational design and robotic fabrication."
        >
          <div className="filter-tags">
            {['All', 'Infrastructure', 'High-Rise', 'Bridges', 'Large Span', 'Geotechnical', 'Coastal'].map((tag) => (
              <span key={tag} onClick={() => setFilter(tag)} className={`tag ${filter === tag ? 'active' : ''}`}>{tag}</span>
            ))}
          </div>
        </PageHeader>
        {projects.length > 0 ? (
          <section className="projects-list-grid">
            {projects.map(project => (
              <ProjectItem key={project.id} project={project} isGrayscale={filter !== 'All' && project.category !== filter} />
            ))}
          </section>
        ) : (
          <EmptyState message="Coming Soon..." subtitle="Lab projects under development" />
        )}
      </div>
    </main>
  );
};

export default Projects;
