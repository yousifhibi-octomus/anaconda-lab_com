import React from 'react';

interface EmptyStateProps {
  message?: string;
  subtitle?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ 
  message = "Coming Soon...", 
  subtitle = "Research in progress" 
}) => {
  return (
    <div className="w-full py-[15px] flex flex-col items-center justify-center text-center relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <div className="w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px]" />
      </div>
      


      {/* Main message */}
      <h2 className="text-4xl md:text-5xl font-display font-bold opacity-10 uppercase tracking-[15px] md:tracking-[25px] mb-6 translate-x-[7.5px] md:translate-x-[12.5px]">
        {message.replace('...', '')}
        {message.includes('...') && (
          <span className="inline-flex">
            <span className="dot-animate">.</span>
            <span className="dot-animate delay-150">.</span>
            <span className="dot-animate delay-300">.</span>
          </span>
        )}
      </h2>

      {/* Subtitle */}
      <div className="flex items-center gap-6 opacity-30">
        <div className="w-8 h-px bg-white/20" />
        <p className="text-[10px] uppercase tracking-[5px] font-bold text-white whitespace-nowrap">
          {subtitle}
        </p>
        <div className="w-8 h-px bg-white/20" />
      </div>

      {/* Bottom decorative element */}
      <div className="mt-10 flex gap-2">
        {[...Array(3)].map((_, i) => (
          <div 
            key={i} 
            className="w-2 h-2 rounded-full animate-bounce" 
            style={{ backgroundColor: '#10b981', opacity: 0.6, animationDelay: `${i * 0.2}s` }} 
          />
        ))}
      </div>
    </div>
  );
};
