import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { dataService } from '../services/DataService';
import { ArrowLeft, Send } from 'lucide-react';

const Enrollment: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const course = dataService.getCourses().find(c => c.id === Number(id));

  return (
    <main className="internal-content">
      <div className="cesis_container max-w-4xl">
        <Link to={`/courses/${id}`} className="flex items-center gap-2 opacity-40 hover:opacity-100 mb-10 transition-all uppercase tracking-widest text-[10px]">
          <ArrowLeft size={14} /> Back to Course
        </Link>
        
        <section className="page-intro mb-16">
          <span className="text-accent uppercase tracking-[4px] text-[10px] font-bold block mb-4">Application Form</span>
          <h1 className="page-title">Enrollment</h1>
          {course && (
            <p className="text-xl font-light opacity-60">Applying for: <strong className="text-white font-semibold">{course.title}</strong></p>
          )}
        </section>

        <form className="bg-[#0a0a0a] border border-white/10 p-8 md:p-16 flex flex-col gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-[10px] uppercase tracking-widest opacity-60 font-bold">Full Name</label>
              <input type="text" id="name" className="bg-transparent border-b border-white/20 py-3 outline-none focus:border-accent transition-colors text-white" placeholder="Jane Doe" required />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-[10px] uppercase tracking-widest opacity-60 font-bold">Email Address</label>
              <input type="email" id="email" className="bg-transparent border-b border-white/20 py-3 outline-none focus:border-accent transition-colors text-white" placeholder="jane@example.com" required />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="portfolio" className="text-[10px] uppercase tracking-widest opacity-60 font-bold">Portfolio Link (Optional)</label>
            <input type="url" id="portfolio" className="bg-transparent border-b border-white/20 py-3 outline-none focus:border-accent transition-colors text-white" placeholder="https://myportfolio.com" />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="experience" className="text-[10px] uppercase tracking-widest opacity-60 font-bold">Experience</label>
            <textarea id="experience" rows={4} className="bg-transparent border-b border-white/20 py-3 outline-none focus:border-accent transition-colors text-white resize-none" placeholder="Briefly describe your experience with Rhino, Grasshopper, etc." required></textarea>
          </div>

          <button type="submit" className="cesis_button mt-8 flex items-center justify-center gap-3 self-center md:self-start">
            Submit Application <Send size={16} />
          </button>
        </form>
      </div>
    </main>
  );
};

export default Enrollment;
