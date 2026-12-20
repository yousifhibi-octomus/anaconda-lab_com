import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { dataService } from '../services/DataService';
import { ArrowLeft, Calendar, Clock, Image as ImageIcon } from 'lucide-react';
import DynamicRenderer from '../components/DynamicRenderer';
import { useLightbox } from '../context/LightboxContext';

const CourseDetail: React.FC = () => {
  const navigate = useNavigate();
  const { openLightbox } = useLightbox();
  const { id } = useParams<{ id: string }>();
  const [course, setCourse] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const load = async () => {
      await dataService.init();
      const item = dataService.getCourseById(id || '');
      setCourse(item);
      setLoading(false);
    };
    load();
  }, [id]);

  if (loading) return <div className="py-60 flex items-center justify-center"><div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin"></div></div>;
  if (!course) return <div className="py-40 text-center"><h2>Course not found</h2></div>;

  const c = course as any;

  return (
    <main className="internal-content">
      <div className="cesis_container">
        <Link to="/courses" className="flex items-center gap-2 opacity-40 hover:opacity-100 mb-10 transition-all uppercase tracking-widest text-[10px]">
          <ArrowLeft size={14} /> Back to Courses
        </Link>
      </div>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row min-h-[480px]">
          {/* Left — Cover Image */}
          {c.image ? (
            <div className="md:w-1/2 shrink-0 cursor-pointer group overflow-hidden" onClick={() => openLightbox(0, [{ url: c.image, description: c.title }])}>
              <img src={c.image} alt={c.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" style={{ minHeight: 400 }} />
            </div>
          ) : (
            <div className="md:w-1/2 shrink-0 bg-white/[0.02] flex items-center justify-center" style={{ minHeight: 400 }}>
              <ImageIcon size={48} className="text-white/10" />
            </div>
          )}

          {/* Right — Info */}
          <div className="flex-1 bg-[#0a0a0a] px-10 md:px-16 py-16 flex flex-col justify-center">
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-6">
                {c.category && (
                  <span className="text-accent font-bold tracking-[4px] text-[10px] uppercase">{c.category}</span>
                )}
                {c.courseLevel && c.courseLevel !== c.category && (
                  <>
                    <span className="w-1 h-1 bg-white/20 rounded-full" />
                    <span className="font-bold tracking-[4px] text-[10px] uppercase" style={{ color: '#10b981' }}>{c.courseLevel}</span>
                  </>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">{c.title}</h1>
              {c.desc && (
                <p className="text-white/50 text-lg leading-relaxed max-w-lg">{c.desc}</p>
              )}
            </div>

            <div className="flex flex-wrap gap-12 border-t border-white/10 pt-10 mb-12">
              <div>
                <p className="text-[10px] uppercase tracking-widest opacity-40 mb-2 font-bold flex items-center gap-2">
                  <Calendar size={12} className="text-accent" /> Next Session
                </p>
                <p className="text-sm font-bold text-white">{c.nextSession || 'Coming Soon'}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest opacity-40 mb-2 font-bold flex items-center gap-2">
                  <Clock size={12} className="text-accent" /> Duration
                </p>
                <p className="text-sm font-bold text-white">{c.duration || '4 Weeks'}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to={`/enroll/${id}`} className="bg-white text-black text-[12px] font-bold uppercase tracking-[3px] px-10 py-5 hover:bg-white/90 transition-all text-center">
                Enroll Now
              </Link>
              <button 
                onClick={() => navigate(`/courses/player/${id}`)}
                className="bg-transparent border border-white/20 text-white text-[12px] font-bold uppercase tracking-[3px] px-10 py-5 hover:bg-white/5 transition-all text-center"
              >
                View Course
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Blocks Rendering */}
      {c.blocks && c.blocks.length > 0 && (
        <div className="cesis_container py-20">
          <div className="max-w-4xl mx-auto">
            <DynamicRenderer blocks={c.blocks} />
          </div>
        </div>
      )}
    </main>
  );
};

export default CourseDetail;
