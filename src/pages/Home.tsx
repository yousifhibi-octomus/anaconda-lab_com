import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Parallax } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { dataService } from '../services/DataService';
import { EmptyState } from '../components/EmptyState';

const Home: React.FC = () => {
  const [projects, setProjects] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const load = async () => {
      await dataService.init();
      const all = dataService.getProjects();
      // Show only top 5 featured or latest
      setProjects(all.slice(0, 5));
      setLoading(false);
    };
    load();
  }, []);

  if (loading) return <div className="h-screen w-full bg-black flex items-center justify-center"><div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin"></div></div>;

  if (projects.length === 0) {
    return (
      <main className="h-screen w-full bg-black flex items-center justify-center">
        <EmptyState message="Coming Soon..." subtitle="Featured projects in selection" />
      </main>
    );
  }

  return (
    <main className="h-screen w-full relative overflow-hidden bg-black">
      <Swiper
        modules={[Navigation, Pagination, Parallax]}
        direction="horizontal"
        loop={true}
        speed={1000}
        parallax={true}
        pagination={{ el: '.project-pagination', clickable: true }}
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }}
        className="main-carousel h-full w-full"
      >
        {projects.map((project, i) => (
          <SwiperSlide key={project.id} className="project-slide">
            <div 
              className="slide-parallax-bg" 
              style={{ backgroundImage: `url('${project.image || project.thumb || ((project.images?.[0] as any)?.url || project.images?.[0] as string)}')` }}
              data-swiper-parallax="20%"
            />
            <div className="slide-overlay" />
            
            <div className="cesis_container slide-content">
              <div className="text-wrap pl-8 md:pl-12">
                <p className="project-subtitle" data-swiper-parallax="-200">
                  {String(i + 1).padStart(2, '0')} / {project.category}
                </p>
                <h1 className="project-title" data-swiper-parallax="-300">
                  {project.title}
                </h1>
                <p className="project-subtitle" data-swiper-parallax="-400">
                  {project.sub || project.subtitle}
                </p>
                <div className="btn-wrap" data-swiper-parallax="-500">
                  <Link to={`/projects/${project.id}`} className="cesis_button">
                    View Project
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
        
        {/* Navigation Arrows */}
        <div className="swiper-button-next"></div>
        <div className="swiper-button-prev"></div>
        
        {/* Custom Pagination Wrapper */}
        <div className="custom-nav-wrap">
          <div className="swiper-pagination project-pagination"></div>
        </div>
      </Swiper>
    </main>
  );
};

export default Home;
