import React from 'react';

interface ProductInfoProps {
  product: any;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({ product: p }) => {
  return (
    <div className="flex-1 bg-[#0a0a0a] px-10 md:px-16 py-14 flex flex-col justify-between">
      <div>
        {p.category && (
          <span className="text-accent font-bold tracking-[4px] text-[10px] uppercase mb-4 block">{p.category}</span>
        )}
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">{p.title}</h1>

        {p.desc && (
          <p className="text-white/50 text-base leading-relaxed max-w-md mb-6">{p.desc}</p>
        )}
      </div>

      <div>
        {/* Spec Row */}
        {(p.material || p.dimensions || p.leadTime || p.price) && (
          <div className="flex flex-wrap justify-between border-t border-white/10 pt-8 mt-4 mb-10">
            {p.price && (
              <div>
                <p className="text-[9px] uppercase tracking-[3px] text-white/30 mb-1">Price</p>
                <p className="text-sm font-bold text-white">{p.price}</p>
              </div>
            )}
            {p.material && (
              <div>
                <p className="text-[9px] uppercase tracking-[3px] text-white/30 mb-1">Material</p>
                <p className="text-sm font-bold text-white">{p.material}</p>
              </div>
            )}
            {p.dimensions && (
              <div>
                <p className="text-[9px] uppercase tracking-[3px] text-white/30 mb-1">Dimensions</p>
                <p className="text-sm font-bold text-white">{p.dimensions}</p>
              </div>
            )}
            {p.leadTime && (
              <div>
                <p className="text-[9px] uppercase tracking-[3px] text-white/30 mb-1">Lead Time</p>
                <p className="text-sm font-bold text-white">{p.leadTime}</p>
              </div>
            )}
          </div>
        )}
        {/* CTA */}
        <button className="bg-white text-black text-[10px] font-bold uppercase tracking-[3px] px-8 py-4 hover:bg-accent hover:text-white transition-all">
          Enquire Now
        </button>
      </div>
    </div>
  );
};

export default ProductInfo;
