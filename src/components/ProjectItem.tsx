import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../services/DataService';
import { dataService } from '../services/DataService';
import { ArrowRight } from 'lucide-react';

interface ProjectItemProps {
  project: Project;
  isGrayscale: boolean;
}

const ProjectItem: React.FC<ProjectItemProps> = ({ project, isGrayscale }) => {
  const slug = project.slug || dataService.slugify(project.title);

  return (
    <div className="project-item group">
      <Link to={`/projects/${project.id}`} className="project-link block">
        <div className="project-thumb-wrap">
          <img 
            src={project.image || project.thumb || ((project.images?.[0] as any)?.url || project.images?.[0] as string)} 
            alt={project.title}
            className="project-thumb w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
            style={{ filter: isGrayscale ? 'grayscale(100%)' : 'none' }}
          />
        </div>
        <div className="project-info-wrap">
          <div className="flex items-end justify-between">
            <div>
              <h4 className="project-item-title">{project.title}</h4>
              <div className="project-item-category">
                <span>{project.category} {project.sub && <span className="opacity-50">/ {project.sub}</span>}</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500 ease-out">
              <ArrowRight size={18} />
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProjectItem;
