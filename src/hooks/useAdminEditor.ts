import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { dataService } from '../services/DataService';

export const useAdminEditor = (type: string | undefined, id: string | undefined) => {
  const navigate = useNavigate();
  const [isNew, setIsNew] = useState(id === 'new');
  const [blocks, setBlocks] = useState<any[]>(id === 'new' ? [{ id: Math.random().toString(36).substr(2, 9), type: 'text', content: '' }] : []);
  const [title, setTitle] = useState('');
  const [meta, setMeta] = useState<any>({});
  const [curriculum, setCurriculum] = useState<any[]>([]);
  const [uploading, setUploading] = useState<string | null>(null);
  const [featUpload, setFeatUpload] = useState(false);
  const [loading, setLoading] = useState(id !== 'new');
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadItem = async () => {
      if (id === 'new') {
        setLoading(false);
        return;
      }
      
      if (type && id) {
        setLoading(true);
        // More robust singularization
        let singular = type;
        if (type === 'projects') singular = 'Project';
        else if (type === 'products') singular = 'Product';
        else if (type === 'courses') singular = 'Course';
        else if (type === 'publications') singular = 'Publication';
        else if (type === 'news') singular = 'News';
        else singular = type.charAt(0).toUpperCase() + type.slice(1, -1);

        // Wait for data if service is still initializing
        await dataService.init();

        if (type === 'about') {
          const item = dataService.getAbout();
          if (item) {
            setTitle('About Page Content');
            setBlocks(item.blocks || []);
            const { blocks: b, ...rest } = item;
            
            const loadedTeam = rest.team !== undefined ? rest.team : [
              { name: 'Jane Doe', role: 'Principal Structural Engineer', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2', desc: 'Jane is the founding principal of Anaconda Labs. With over 15 years of experience in structural analysis and sustainable infrastructure development, she has spearheaded numerous award-winning bridge and highway projects across Europe and Asia.' },
              { name: 'John Smith', role: 'Head of Infrastructure Planning', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a', desc: 'John leads the urban infrastructure division. He specializes in smart city design, sustainable drainage systems, and the integration of artificial intelligence into traffic optimization.' },
              { name: 'Alice Johnson', role: 'Sustainability Lead', img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e', desc: "Alice coordinates the lab's environmental impact studies. Her research focuses on eco-friendly concrete, carbon-negative materials, and sustainable construction practices." },
              { name: 'Michael Lee', role: 'Geotechnical Specialist', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7', desc: 'Michael bridges the gap between theoretical soil mechanics and practical foundation engineering. He manages advanced geotechnical surveys and foundation designs for high-rise structures.' },
            ];

            const teamWithIds = loadedTeam.map((m: any, idx: number) => ({
              id: m.id || `${m.name.replace(/\s+/g, '-').toLowerCase()}-${idx}-${Math.random().toString(36).substr(2, 5)}`,
              ...m
            }));

            setMeta({
              ...rest,
              team: teamWithIds
            });
            setIsNew(false);
          } else {
            // Initial About setup if empty
            setTitle('About Page Content');
            setBlocks([]);
            
            const seedTeam = [
              { name: 'Jane Doe', role: 'Principal Structural Engineer', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2', desc: 'Jane is the founding principal of Anaconda Labs. With over 15 years of experience in structural analysis and sustainable infrastructure development, she has spearheaded numerous award-winning bridge and highway projects across Europe and Asia.' },
              { name: 'John Smith', role: 'Head of Infrastructure Planning', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a', desc: 'John leads the urban infrastructure division. He specializes in smart city design, sustainable drainage systems, and the integration of artificial intelligence into traffic optimization.' },
              { name: 'Alice Johnson', role: 'Sustainability Lead', img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e', desc: "Alice coordinates the lab's environmental impact studies. Her research focuses on eco-friendly concrete, carbon-negative materials, and sustainable construction practices." },
              { name: 'Michael Lee', role: 'Geotechnical Specialist', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7', desc: 'Michael bridges the gap between theoretical soil mechanics and practical foundation engineering. He manages advanced geotechnical surveys and foundation designs for high-rise structures.' },
            ];

            const teamWithIds = seedTeam.map((m: any, idx: number) => ({
              id: m.id || `${m.name.replace(/\s+/g, '-').toLowerCase()}-${idx}-${Math.random().toString(36).substr(2, 5)}`,
              ...m
            }));

            setMeta({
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
              haiPhone: "+1 (213) 555 0199",
              team: teamWithIds
            });
            setIsNew(true);
          }
        } else {
          const methodName = `get${singular}ById`;
          const item = (dataService as any)[methodName]?.(id);
          if (item) {
            setTitle(item.title || `Untitled ${singular}`);
            setBlocks(item.blocks || []);
            setCurriculum(item.curriculum || []);
            const { title: t, blocks: b, id: i, curriculum: c, ...rest } = item;
            setMeta({ ...rest, id: i });
            setIsNew(false);
          } else {
            // Final fallback: direct scan if dynamic method failed
            const all = (dataService as any)[`get${singular}s`]?.() || [];
            const found = all.find((x: any) => String(x.id) === String(id));
            if (found) {
              setTitle(found.title || `Untitled ${singular}`);
              setBlocks(found.blocks || []);
              setCurriculum(found.curriculum || []);
              const { title: t, blocks: b, id: i, curriculum: c, ...rest } = found;
              setMeta({ ...rest, id: i });
              setIsNew(false);
            } else {
              console.warn(`AdminEditor: Item ${id} of type ${type} not found.`);
              setError(true);
            }
          }
        }
        setLoading(false);
      }
    };

    loadItem();
  }, [id, type]);

  const upload = async (file: File, onDone: (url: string) => void, setLoad: (v: boolean) => void) => {
    setLoad(true);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      try {
        const API_BASE = import.meta.env.VITE_API_URL || '';
        const res = await fetch(`${API_BASE}/api/upload`, { 
          method: 'POST', 
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: file.name, data: reader.result }) 
        });
        if (!res.ok) throw new Error('Upload API failed');
        const { url } = await res.json();
        onDone(url);
      } catch (err) {
        console.warn('Upload API not found (Vercel mode). Using base64 directly for testing.');
        onDone(reader.result as string);
      } finally { setLoad(false); }
    };
  };

  const save = async () => {
    if (!type) return;
    try {
      setLoading(true);
      if (type === 'about') {
        await dataService.saveAbout({ blocks, ...meta });
      } else {
        await dataService.saveItem(type, { id: isNew ? undefined : id, title, blocks, curriculum, ...meta });
      }
      navigate('/adminpage');
    } catch (err: any) {
      console.error(err);
      alert('Failed to save: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const addBlock = (blockType: string) => setBlocks([...blocks, { id: Math.random().toString(36).substr(2, 9), type: blockType, content: '' }]);
  const removeBlock = (idx: number) => setBlocks(blocks.filter((_, i) => i !== idx));
  const updateBlock = (idx: number, content: string) => {
    const b = [...blocks];
    b[idx].content = content;
    setBlocks(b);
  };

  return { title, setTitle, blocks, setBlocks, meta, setMeta, curriculum, setCurriculum, isNew, uploading, setUploading, featUpload, setFeatUpload, loading, error, upload, save, addBlock, removeBlock, updateBlock };
};
