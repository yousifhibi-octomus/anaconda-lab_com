import React from 'react';

interface PageHeaderProps {
  subtitle?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ subtitle, title, description, children }) => {
  return (
    <section className="page-intro mb-[15px] text-center">
      {subtitle && (
        <span 
          className="uppercase tracking-[5px] text-[10px] font-bold block mb-4 animate-fade-in"
          style={{ color: '#10b981' }}
        >
          {subtitle}
        </span>
      )}
      <h1 className="page-title text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
        {title}
      </h1>
      {description && (
        <p className="text-lg md:text-xl opacity-50 max-w-2xl font-light mx-auto mb-10 leading-relaxed">
          {description}
        </p>
      )}
      {children && (
        <div className="flex justify-center mt-4">
          {children}
        </div>
      )}
      <div className="w-20 h-px bg-white/10 mx-auto mt-16" />
    </section>
  );
};

export default PageHeader;
