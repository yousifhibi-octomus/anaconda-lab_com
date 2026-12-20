import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../services/DataService';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const p = product as any;
  const image = p.image || p.thumb || p.img || '';
  const to = `/products/${p.id || p.slug}`;

  return (
    <Link to={to} className="product-card group block cursor-pointer">
      <div className="aspect-square overflow-hidden bg-[#111] mb-6 relative">
        <img 
          src={image}
          alt={product.title} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
        />
        {product.category && (
          <div className="absolute top-4 left-4">
            <span className="bg-accent text-white text-[9px] uppercase tracking-widest font-bold py-1 px-3">
              {product.category}
            </span>
          </div>
        )}
        <div className="absolute bottom-0 right-0 bg-white text-black p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
          <ChevronRight size={20} />
        </div>
      </div>
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-display font-bold group-hover:text-accent transition-colors">{product.title}</h3>
        {p.price && <span className="text-accent font-bold">{p.price}</span>}
      </div>
      {p.desc && (
        <p className="text-sm opacity-50 font-light line-clamp-2">{p.desc}</p>
      )}
    </Link>
  );
};

export default ProductCard;
