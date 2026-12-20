import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { dataService } from '../services/DataService';
import { ArrowLeft, BookOpen, User, Calendar, ExternalLink, Play, FileText } from 'lucide-react';
import DynamicRenderer from '../components/DynamicRenderer';
import { useLightbox } from '../context/LightboxContext';

const PublicationDetail: React.FC = () => {
  const { openLightbox } = useLightbox();
  const { id } = useParams<{ id: string }>();
  const [pub, setPub] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const load = async () => {
      await dataService.init();
      const item = dataService.getPublicationById(id || '');
      setPub(item);
      setLoading(false);
    };
    load();
  }, [id]);

  if (loading) return <div className="py-60 flex items-center justify-center"><div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin"></div></div>;
  if (!pub) return <div className="py-40 text-center"><h2>Article not found</h2></div>;

  return (
    <main className="internal-content">
      <div className="cesis_container max-w-6xl">
        <Link to="/publications" className="flex items-center gap-2 opacity-40 hover:opacity-100 mb-10 transition-all uppercase tracking-widest text-[10px]">
          <ArrowLeft size={14} /> Back to Publications
        </Link>
        
        <article>
          <section className="mb-12">
            <span className="text-accent uppercase tracking-[4px] text-[10px] font-bold block mb-4 flex items-center gap-2">
               <BookOpen size={10} /> {(pub as any).journal}
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-8">{pub.title}</h1>
            
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-[10px] uppercase tracking-widest opacity-60 border-y border-white/10 py-6 mb-12">
              <span className="flex items-center gap-2"><User size={12} /> {pub.author}</span>
              <span className="flex items-center gap-2"><Calendar size={12} /> {pub.year}</span>
              {pub.link && (
                <a href={pub.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-accent hover:opacity-100 transition-all font-bold">
                  <ExternalLink size={12} /> External Link
                </a>
              )}
              {(pub as any).pdfLink && (
                <a href={(pub as any).pdfLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-accent hover:opacity-100 transition-all font-bold">
                  <FileText size={12} /> View PDF
                </a>
              )}
              {(pub as any).videoLink && (
                <a href={(pub as any).videoLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-accent hover:opacity-100 transition-all font-bold">
                  <Play size={12} /> Watch Video
                </a>
              )}
            </div>
          </section>

          <div 
            className="w-full aspect-[21/9] bg-[#111] overflow-hidden mb-16 border border-white/10 cursor-pointer group"
            onClick={() => openLightbox(0, [{ url: pub.image, description: pub.title }])}
          >
            <img src={pub.image} alt={pub.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
          </div>

          <div className="prose prose-invert prose-lg max-w-none opacity-80 font-light leading-relaxed mb-12">
            {(pub as any).blocks ? (
              <DynamicRenderer blocks={(pub as any).blocks} />
            ) : (
              <>
                <p className="text-2xl mb-8 font-medium text-white">{pub.desc}</p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor 
                  in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>
                <h3 className="text-white font-display text-2xl mt-12 mb-6">Methodology & Approach</h3>
                <p>
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. 
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, 
                  eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                </p>
                <div className="my-12 p-8 border border-white/10 bg-white/5 border-l-4 border-l-accent">
                   <p className="italic text-xl">"The intersection of computational geometry and robotic assembly offers unprecedented freedom in architectural expression."</p>
                </div>
                <p>
                  Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui 
                  ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.
                </p>
              </>
            )}
          </div>
        </article>

      </div>
    </main>
  );
};

export default PublicationDetail;
