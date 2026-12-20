export interface Course {
  id: number;
  title: string;
  tag: string;
  desc: string;
  image: string;
  courseLevel?: string;
  duration?: string;
  nextSession?: string;
}

export const featuredCourses: Course[] = [
  {
    id: 1,
    title: 'Finite Element Analysis 101',
    tag: 'Foundations',
    desc: 'An immersion into computational structural mechanics. Learn to model and simulate structural behavior under extreme load cases.',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
    courseLevel: 'Beginner',
    duration: '6 Weeks',
    nextSession: 'Oct 1st'
  },
  {
    id: 2,
    title: 'Seismic Retrofitting Techniques',
    tag: 'Advanced',
    desc: 'Bridge the gap between historic structures and modern safety codes. Learn advanced damping, base isolation, and structural reinforcement strategies.',
    image: 'https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
    courseLevel: 'Advanced',
    duration: '8 Weeks',
    nextSession: 'Nov 15th'
  },
  {
    id: 3,
    title: 'Parametric Structural Scripting',
    tag: 'Masterclass',
    desc: 'Integrate Rhino, Grasshopper, and Karamba3D to generate parametrically optimized, structurally sound geometries for complex infrastructures.',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80',
    courseLevel: 'Masterclass',
    duration: '10 Weeks',
    nextSession: 'Jan 10th'
  }
];

export const specializedModules = [
  {
    id: 1,
    title: 'Advanced Concrete Shell Design',
    lessons: 12,
    duration: '24 hours',
    level: 'Advanced',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'Wind Load Optimization for High-Rises',
    lessons: 8,
    duration: '16 hours',
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=800&q=80'
  }
];
