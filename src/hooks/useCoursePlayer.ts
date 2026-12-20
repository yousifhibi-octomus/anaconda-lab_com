import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { dataService, Course, CourseLesson } from '../services/DataService';

export const useCoursePlayer = (courseId?: string) => {
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [activeLesson, setActiveLesson] = useState<CourseLesson | null>(null);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const loadCourse = async () => {
      await dataService.init();
      const c = dataService.getCourseById(courseId || '');
      if (c) {
        setCourse(c);
        if (c.curriculum && c.curriculum.length > 0 && c.curriculum[0].lessons.length > 0) {
          setActiveLesson(c.curriculum[0].lessons[0]);
          setExpandedSections(new Set([c.curriculum[0].id]));
        }
      } else {
        navigate('/courses');
      }
    };
    loadCourse();
  }, [courseId, navigate]);

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  return {
    course,
    activeLesson,
    setActiveLesson,
    expandedSections,
    toggleSection,
    activeTab,
    setActiveTab,
    sidebarOpen,
    setSidebarOpen,
    curriculum: course?.curriculum || []
  };
};
