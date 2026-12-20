import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, BookOpen, Play } from 'lucide-react';
import { Publication } from '../services/DataService';

interface PublicationItemProps {
  pub: Publication;
}

const PublicationItem: React.FC<PublicationItemProps> = ({ pub }) => {
  return (
    <article className="publication-item group grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-b border-white/5 pb-12">
      <div className="lg:col-span-4 overflow-hidden aspect-video border border-white/10">
        <img 
          src={pub.image} 
          alt={pub.title} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
        />
      </div>
      <div className="lg:col-span-8 flex flex-col gap-6">
        <div className="flex items-center gap-4 text-accent text-[10px] uppercase tracking-widest font-bold">
          <span>{pub.journal || (pub as any).publisher}</span>
          <span className="w-1 h-1 bg-white/20 rounded-full"></span>
          <span className="opacity-60">{pub.year}</span>
        </div>
        <h2 className="text-3xl font-display font-bold group-hover:text-accent transition-colors">{pub.title}</h2>
        <p className="text-lg opacity-60 leading-relaxed font-light line-clamp-2">{pub.desc}</p>
        <div className="flex flex-wrap gap-6 mt-2">
          <Link to={`/publications/${pub.id}`} className="flex items-center gap-2 text-[11px] uppercase tracking-widest font-bold opacity-60 hover:opacity-100 hover:text-accent transition-all"><BookOpen size={14} /> Read Article</Link>
          {pub.link && (
            <a href={pub.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[11px] uppercase tracking-widest font-bold opacity-60 hover:opacity-100 hover:text-accent transition-all"><ExternalLink size={14} /> View Publication</a>
          )}
          {(pub as any).videoLink && (
            <a href={(pub as any).videoLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[11px] uppercase tracking-widest font-bold text-accent hover:opacity-80 transition-all"><Play size={14} /> Watch Video</a>
          )}
        </div>
      </div>
    </article>
  );
};

export default PublicationItem;
