import React from 'react';
import { Building, Navigation, MapPin, Mail, Phone, X } from 'lucide-react';
import { useLightbox } from '../context/LightboxContext';
import { dataService } from '../services/DataService';

const About: React.FC = () => {
  const { openLightbox } = useLightbox();
  const aboutData = dataService.getAbout();
  const [selectedMember, setSelectedMember] = React.useState<any | null>(null);

  // Fallback defaults
  const content = aboutData || {
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&h=500&q=80",
    desc: "Anaconda Labs is a premier structural engineering platform dedicated to sustainable infrastructure, urban development, and structural innovation. We bridge the gap between advanced structural theory and practical construction. Our mission is to design, develop, and engineer the sustainable infrastructure of tomorrow.",
    lonTitle: "Anaconda Labs Ltd",
    lonAddr1: "128 City Road",
    lonAddr2: "London, United Kingdom — EC1V 2NX",
    lonEmail: "london@anaconda.com",
    lonPhone: "+44 20 7123 4567",
    haiTitle: "Anaconda Labs",
    haiAddr1: "Digital Innovation Center",
    haiAddr2: "Haifa, Israel",
    haiEmail: "haifa@anaconda.com",
    haiPhone: "+1 (213) 555 0199"
  };

  const teamMembers = content.team !== undefined ? content.team : [
    { name: 'Jane Doe', role: 'Principal Structural Engineer', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2', desc: 'Jane is the founding principal of Anaconda Labs. With over 15 years of experience in structural analysis and sustainable infrastructure development, she has spearheaded numerous award-winning bridge and highway projects across Europe and Asia.' },
    { name: 'John Smith', role: 'Head of Infrastructure Planning', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a', desc: 'John leads the urban infrastructure division. He specializes in smart city design, sustainable drainage systems, and the integration of artificial intelligence into traffic optimization.' },
    { name: 'Alice Johnson', role: 'Sustainability Lead', img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e', desc: "Alice coordinates the lab's environmental impact studies. Her research focuses on eco-friendly concrete, carbon-negative materials, and sustainable construction practices." },
    { name: 'Michael Lee', role: 'Geotechnical Specialist', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7', desc: 'Michael bridges the gap between theoretical soil mechanics and practical foundation engineering. He manages advanced geotechnical surveys and foundation designs for high-rise structures.' },
  ];

  const allAboutImages = [
    { url: content.image, description: 'Anaconda Labs Team' },
    ...teamMembers.map((m: any) => ({ url: m.img ? `${m.img}${m.img.includes('?') ? '' : '?auto=format&fit=crop&w=1200&q=80'}` : '', description: `${m.name} — ${m.role}` }))
  ];

  const handleImageClick = (url: string) => {
    if (!url) return;
    const idx = allAboutImages.findIndex(img => img.url.includes(url.split('?')[0]));
    openLightbox(idx >= 0 ? idx : 0, allAboutImages);
  };

  return (
    <main className="internal-content">
      <div className="cesis_content_container py-[15px]">
        <section className="about-split-layout">
          <div className="about-left-col">
            <h2 className="section-title">About us</h2>
            <img
              src={content.image}
              alt="Team"
              className="team-image cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => handleImageClick(content.image)}
            />
            <div 
              className="about-description ql-editor"
              dangerouslySetInnerHTML={{ __html: content.desc || '' }}
            />
          </div>

          <div className="about-right-col">
            <h2 className="section-title">Locations:</h2>
            
            <div className="office-block">
              <h3 className="office-title">London Office:</h3>
              <ul className="office-details">
                <li><Building size={16} /> {content.lonTitle}</li>
                <li><Navigation size={16} /> {content.lonAddr1}</li>
                <li><MapPin size={16} /> {content.lonAddr2}</li>
                <li><Mail size={16} /> {content.lonEmail}</li>
                <li><Phone size={16} /> {content.lonPhone}</li>
              </ul>
            </div>

            <div className="office-block">
              <h3 className="office-title">Haifa Office:</h3>
              <ul className="office-details">
                <li><Building size={16} /> {content.haiTitle}</li>
                <li><Navigation size={16} /> {content.haiAddr1}</li>
                <li><MapPin size={16} /> {content.haiAddr2}</li>
                <li><Mail size={16} /> {content.haiEmail}</li>
                <li><Phone size={16} /> {content.haiPhone}</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="team-section">
          <h2 className="section-title mb-16">Our Team</h2>
          <div className="flex flex-col gap-24">
            {teamMembers.map((member: any, i: number) => {
              const isEven = i % 2 === 0;
              return (
                <div 
                  key={i} 
                  className={`flex flex-col items-center gap-12 group cursor-pointer ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  onClick={() => setSelectedMember(member)}
                >
                  <div className="w-full md:flex-1 flex flex-col justify-center px-4 md:px-12">
                    <h3 className="text-4xl font-display font-bold mb-2 group-hover:text-accent transition-colors">{member.name}</h3>
                    <span className="text-[10px] font-bold uppercase tracking-[4px] text-accent mb-6 block">{member.role}</span>
                    <p className="text-sm text-white/60 leading-relaxed font-light line-clamp-6">
                      {member.desc}
                    </p>
                    <div className="mt-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">
                      <span className="w-8 h-[1px] bg-white/20 group-hover:bg-accent transition-colors" />
                      Read Full Bio
                    </div>
                  </div>
                  <div className="w-64 md:w-[320px] shrink-0">
                    <div className="aspect-[3/4] overflow-hidden bg-gray-900 rounded-[2rem] relative shadow-2xl">
                      {member.img ? (
                        <img 
                          src={member.img.includes('?') ? member.img : `${member.img}?auto=format&fit=crop&w=800&h=1000&q=80`} 
                          alt={member.name} 
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white/10 italic text-sm">No Photo Available</div>
                      )}
                      <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Team Member Detail Modal */}
      {selectedMember && (
        <div 
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedMember(null)}
        >
          <div 
            className="relative bg-neutral-900/90 backdrop-blur-2xl border border-white/10 w-full max-w-4xl rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] flex flex-col md:flex-row animate-scale-up"
            onClick={(e) => e.stopPropagation()}
            style={{ maxHeight: 'calc(100vh - 4rem)' }}
          >
            {/* Top Right Close Button */}
            <button 
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 md:top-6 md:right-6 p-2 bg-black/50 hover:bg-accent border border-white/10 rounded-full text-white transition-all z-20 shadow-xl backdrop-blur-md"
              aria-label="Close details"
            >
              <X size={18} />
            </button>

            {/* Left Image Section */}
            <div className="w-full md:w-[35%] shrink-0 bg-neutral-950 relative overflow-hidden flex items-center justify-center">
              {selectedMember.img ? (
                <img 
                  src={selectedMember.img.includes('?') ? selectedMember.img : `${selectedMember.img}?auto=format&fit=crop&w=600&h=800&q=80`} 
                  alt={selectedMember.name} 
                  className="w-full h-full object-cover max-h-[40vh] md:max-h-none opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-700" 
                />
              ) : (
                <div className="w-full h-full min-h-[300px] flex items-center justify-center text-white/20 italic text-sm">No Photo</div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/90 to-transparent md:hidden" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-neutral-900/90 hidden md:block" />
            </div>

            {/* Right Info Section */}
            <div className="w-full md:flex-1 p-6 md:p-12 flex flex-col justify-start text-white overflow-y-auto custom-scrollbar relative">
              <div className="pr-8">
                <span className="text-[10px] font-bold uppercase tracking-[5px] text-accent mb-3 block">{selectedMember.role}</span>
                <h3 className="text-3xl md:text-5xl font-display font-bold mb-6 tracking-wide leading-tight">{selectedMember.name}</h3>
                
                <div className="w-16 h-[2px] bg-accent/80 mb-8" />
                
                <div className="text-sm md:text-base text-white/70 leading-loose font-light whitespace-pre-wrap pb-6">
                  {selectedMember.desc || `${selectedMember.name} is a key contributor at Anaconda Labs, driving forward our advanced structural designs and sustainable infrastructure projects.`}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default About;
