import { useState, useRef } from 'react';
import { CourseSection, CourseLesson } from '../services/DataService';

export interface UseCurriculumManagerProps {
  curriculum: CourseSection[];
  setCurriculum: (curriculum: CourseSection[]) => void;
}

export const useCurriculumManager = ({ curriculum, setCurriculum }: UseCurriculumManagerProps) => {
  const [editingLesson, setEditingLesson] = useState<{ sectionId: string; lesson: CourseLesson } | null>(null);
  const blockFileRef = useRef<HTMLInputElement>(null);
  const [uploadingBlock, setUploadingBlock] = useState<string | null>(null);

  const addSection = () => {
    const newSection: CourseSection = {
      id: Math.random().toString(36).substring(2, 11),
      title: 'New Section',
      order: curriculum.length + 1,
      lessons: []
    };
    setCurriculum([...curriculum, newSection]);
  };

  const updateSection = (sectionId: string, updates: Partial<CourseSection>) => {
    setCurriculum(curriculum.map(s => s.id === sectionId ? { ...s, ...updates } : s));
  };

  const removeSection = (sectionId: string) => {
    setCurriculum(curriculum.filter(s => s.id !== sectionId));
  };

  const addLesson = (sectionId: string) => {
    setCurriculum(curriculum.map(s => {
      if (s.id === sectionId) {
        const newLesson: CourseLesson = {
          id: Math.random().toString(36).substring(2, 11),
          title: 'New Lesson',
          type: 'video',
          videoUrl: '',
          duration: '0:00',
          description: '',
          order: s.lessons.length + 1,
          blocks: []
        };
        return { ...s, lessons: [...s.lessons, newLesson] };
      }
      return s;
    }));
  };

  const updateLesson = (sectionId: string, lessonId: string, updates: Partial<CourseLesson>) => {
    setCurriculum(curriculum.map(s => {
      if (s.id === sectionId) {
        return {
          ...s,
          lessons: s.lessons.map(l => l.id === lessonId ? { ...l, ...updates } : l)
        };
      }
      return s;
    }));
  };

  const removeLesson = (sectionId: string, lessonId: string) => {
    setCurriculum(curriculum.map(s => {
      if (s.id === sectionId) {
        return { ...s, lessons: s.lessons.filter(l => l.id !== lessonId) };
      }
      return s;
    }));
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newCurriculum = [...curriculum];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= newCurriculum.length) return;
    
    [newCurriculum[index], newCurriculum[newIndex]] = [newCurriculum[newIndex], newCurriculum[index]];
    newCurriculum.forEach((s, i) => s.order = i + 1);
    setCurriculum(newCurriculum);
  };

  const moveLesson = (sectionId: string, index: number, direction: 'up' | 'down') => {
    setCurriculum(curriculum.map(s => {
      if (s.id === sectionId) {
        const newLessons = [...s.lessons];
        const newIndex = direction === 'up' ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= newLessons.length) return s;
        
        [newLessons[index], newLessons[newIndex]] = [newLessons[newIndex], newLessons[index]];
        newLessons.forEach((l, i) => l.order = i + 1);
        return { ...s, lessons: newLessons };
      }
      return s;
    }));
  };

  return {
    editingLesson,
    setEditingLesson,
    blockFileRef,
    uploadingBlock,
    setUploadingBlock,
    addSection,
    updateSection,
    removeSection,
    addLesson,
    updateLesson,
    removeLesson,
    moveSection,
    moveLesson
  };
};
