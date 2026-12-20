import React from 'react';
import { Link } from 'react-router-dom';
import { dataService } from '../services/DataService';
import PageHeader from '../components/PageHeader';
import { EmptyState } from '../components/EmptyState';

const Courses: React.FC = () => {
  const [featuredCourses, setFeaturedCourses] = React.useState<any[]>([]);
  const [specializedModules, setSpecializedModules] = React.useState<any[]>([]);

  React.useEffect(() => {
    const refresh = async () => {
      await dataService.init();
      const allCourses = dataService.getCourses();
      setFeaturedCourses(allCourses.filter(c => !c.isModule));
      setSpecializedModules(allCourses.filter(c => c.isModule));
    };
    refresh();
    const timer = setTimeout(refresh, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="internal-content">
      <div className="cesis_content_container py-[15px]">
        <PageHeader 
          subtitle="Learning the Lab" 
          title="Courses / Workshops"
          description="Mastering computational design and robotic fabrication through our specialized curriculum."
        />
        <section className="featured-courses">
          {featuredCourses.length > 0 ? (
            featuredCourses.map(course => (
              <div key={course.id} className="featured-course-card">
                <img src={course.image} alt={course.title} className="course-image" />
                <div className="course-info">
                  <span className="course-tag">{course.tag}</span>
                  <h2 className="course-title">{course.title}</h2>
                  <p className="course-desc">{course.desc}</p>
                  <Link to={`/courses/${course.id}`} className="cesis_button">View Details</Link>
                </div>
              </div>
            ))
          ) : (
            <EmptyState message="Coming Soon..." subtitle="Core curriculum in development" />
          )}
        </section>
        <div className="courses-grid-section">
          <h2 className="section-title">Specialized Modules</h2>
          <div className="courses-grid">
            {specializedModules.length > 0 ? (
              specializedModules.map((module, i) => (
                <div key={i} className="grid-course-card">
                  <img src={module.image} alt={module.title} className="grid-course-img" />
                  <div className="grid-course-info">
                    <span className="course-tag">{module.tag}</span>
                    <h3 className="grid-course-title">{module.title}</h3>
                    <Link to="/contact" className="cesis_button" style={{ padding: '10px 20px', fontSize: '10px' }}>Details</Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full">
                <EmptyState message="Coming Soon..." subtitle="Advanced modules in production" />
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Courses;
