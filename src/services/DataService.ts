import { projectsData } from '../data/projects';
import { featuredCourses, specializedModules } from '../data/courses';
import { productsData } from '../data/products';
import { newsData } from '../data/news';
import { publicationsData } from '../data/publications';

/**
 * Core interfaces for the application data model
 */
export interface Project {
  id: number | string;
  title: string;
  category?: string;
  status?: string;
  sub?: string;
  thumb?: string;
  image?: string;
  modelUrl?: string;
  desc?: string;
  images?: any[];
  blocks?: any[];
  sections?: any[];
  tag?: string;
  slug?: string;
}

export interface NewsItem {
  id: number | string;
  title: string;
  category?: string;
  year?: string;
  thumb?: string;
  image?: string;
  desc?: string;
  content?: string;
  link?: string;
  videoLink?: string;
  blocks?: any[];
}

export interface CourseLesson {
  id: string;
  title: string;
  type: 'video' | 'document';
  videoUrl?: string;
  duration: string;
  description?: string;
  order: number;
  notes?: string;
  qa?: string;
  resources?: { name: string; url: string; size?: string }[];
  blocks?: any[];
}

export interface CourseSection {
  id: string;
  title: string;
  order: number;
  lessons: CourseLesson[];
}

export interface Course {
  id: number | string;
  title: string;
  courseLevel?: string;
  category?: string;
  tag?: string;
  duration?: string;
  nextSession?: string;
  image?: string;
  desc?: string;
  blocks?: any[];
  curriculum?: CourseSection[];
  notes?: string;
  qa?: string;
  resources?: { name: string; url: string; size?: string }[];
  isModule?: boolean;
}

export interface Product {
  id: number | string;
  title: string;
  category?: string;
  status?: string;
  price?: string;
  material?: string;
  dimensions?: string;
  leadTime?: string;
  image?: string;
  blocks?: any[];
}

export interface Publication {
  id: number | string;
  title: string;
  category?: string;
  publisher?: string;
  journal?: string;
  year?: string;
  image?: string;
  desc?: string;
  link?: string;
  pdfLink?: string;
  blocks?: any[];
}

/**
 * DataService: A Singleton service for managing application data persistence.
 * Uses local mock data and localStorage for client-side persistence without a backend.
 */
class DataService {
  private static instance: DataService;
  private cache: Record<string, any[]> = {};
  private initPromise: Promise<void> | null = null;

  private constructor() {}

  public static getInstance(): DataService {
    if (!DataService.instance) {
      DataService.instance = new DataService();
    }
    return DataService.instance;
  }

  private loadMockData(type: string): any[] {
    switch (type) {
      case 'projects': return [...projectsData];
      case 'courses': return [
        ...featuredCourses.map(c => ({ ...c, isModule: false })),
        ...specializedModules.map(m => ({ ...m, isModule: true }))
      ];
      case 'products': return [...productsData];
      case 'news': return [...newsData];
      case 'publications': return [...publicationsData];
      case 'subscribers': return [];
      case 'about': return [];
      default: return [];
    }
  }

  private async fetchDb(type: string): Promise<any[]> {
    const localData = localStorage.getItem(`db_v8_${type}`);
    if (localData) {
      const parsed = JSON.parse(localData);
      // If local storage has data, use it. But if it's completely empty, fallback to mock data.
      if (Array.isArray(parsed) && parsed.length > 0) {
        this.cache[type] = parsed;
        return parsed;
      }
    }
    
    // Force load from static mock data files
    const data = this.loadMockData(type);
    this.cache[type] = data;
    try {
      localStorage.setItem(`db_v8_${type}`, JSON.stringify(data));
    } catch (e) {
      console.error('Local storage quota exceeded', e);
    }
    return data;
  }

  private async saveDb(type: string, items: any[]): Promise<void> {
    this.cache[type] = items;
    try {
      localStorage.setItem(`db_v8_${type}`, JSON.stringify(items));
    } catch (e) {
      console.error('Local storage quota exceeded', e);
      alert('Failed to save to LocalStorage (5MB limit exceeded).');
    }
  }

  public getProjects(): Project[] { return this.cache['projects'] || []; }
  public getProducts(): Product[] { return this.cache['products'] || []; }
  public getPublications(): Publication[] { return this.cache['publications'] || []; }
  public getCourses(): Course[] { return this.cache['courses'] || []; }
  public getModules(): any[] { return []; }
  public getNews(): NewsItem[] { return this.cache['news'] || []; }
  public getSubscribers(): any[] { return this.cache['subscribers'] || []; }
  public getAbout(): any { return this.cache['about']?.[0] || null; }

  public async init(): Promise<void> {
    if (this.initPromise) return this.initPromise;
    
    this.initPromise = (async () => {
      await Promise.all([
        this.fetchDb('projects'),
        this.fetchDb('products'),
        this.fetchDb('publications'),
        this.fetchDb('courses'),
        this.fetchDb('news'),
        this.fetchDb('subscribers'),
        this.fetchDb('about')
      ]);
    })();
    
    return this.initPromise;
  }

  public async deleteItem(type: string, id: number | string): Promise<void> {
    const items = await this.fetchDb(type);
    const updated = items.filter((i: any) => String(i.id) !== String(id));
    await this.saveDb(type, updated);
  }

  public async saveItem(type: string, item: any): Promise<void> {
    const items = await this.fetchDb(type);
    const idx = items.findIndex((i: any) => String(i.id) === String(item.id));
    let updated;

    if (idx >= 0) {
      updated = [...items];
      updated[idx] = { ...items[idx], ...item };
    } else {
      updated = [{ ...item, id: Date.now() }, ...items];
    }
    
    await this.saveDb(type, updated);
  }

  public async saveAbout(data: any): Promise<void> {
    await this.saveDb('about', [data]);
  }

  public getProjectById(id: string | number): Project | undefined {
    return this.getProjects().find(p => String(p.id) === String(id));
  }

  public getCourseById(id: string | number): Course | undefined {
    return this.getCourses().find(c => String(c.id) === String(id));
  }

  public getNewsById(id: string | number): NewsItem | undefined {
    return this.getNews().find(n => String(n.id) === String(id));
  }

  public getProductById(id: string | number): Product | undefined {
    return this.getProducts().find(p => String(p.id) === String(id));
  }

  public getPublicationById(id: string | number): Publication | undefined {
    return this.getPublications().find(p => String(p.id) === String(id));
  }

  public getModuleById(id: string | number): any | undefined {
    return this.getModules().find(m => String(m.id) === String(id));
  }

  public slugify(text: string): string {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]+/g, '')
      .replace(/--+/g, '-');
  }
}

export const dataService = DataService.getInstance();
dataService.init();
