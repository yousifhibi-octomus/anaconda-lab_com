export interface Publication {
  id: number;
  title: string;
  category: string;
  publisher: string;
  journal?: string;
  year: string;
  image: string;
  desc?: string;
  link?: string;
}

export const publicationsData: Publication[] = [
  {
    id: 1,
    title: 'Non-linear Seismic Response of Parametric Diagrids',
    category: 'Research Paper',
    publisher: 'ASCE Journal of Structural Engineering',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
    desc: 'An in-depth analysis of how geometrically complex diagrid structures behave under multi-directional cyclic loading.'
  },
  {
    id: 2,
    title: 'Wind Load Optimization on Asymmetric High-Rises',
    category: 'Conference Proceedings',
    publisher: 'International Association for Bridge and Structural Engineering',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=800&q=80',
    desc: 'Using evolutionary solvers to sculpt the exterior envelope of supertall structures, mitigating vortex shedding effects.'
  },
  {
    id: 3,
    title: 'Geopolymer Concrete: Carbon Negative Substructures',
    category: 'Whitepaper',
    publisher: 'Anaconda Labs Press',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1513828742140-ccaa28f3eda0?auto=format&fit=crop&w=800&q=80',
    desc: 'Our proprietary mix design for foundations, replacing Portland cement with industrial by-products to achieve negative carbon footprints.'
  }
];
