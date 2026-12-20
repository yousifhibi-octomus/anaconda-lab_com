import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, ShoppingBag, BookOpen, FileText, LogOut, Plus } from 'lucide-react';

interface DashboardSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="w-64 bg-[#1d2327] text-white flex flex-col shrink-0">
      <div className="p-4 bg-[#1d2327] text-white border-b border-white/10 flex items-center gap-3">
         <div className="w-8 h-8 bg-[#10b981] rounded flex items-center justify-center font-bold">E</div>
         <span className="font-semibold tracking-wide">Anaconda Labs</span>
      </div>
      
      <nav className="flex-1 py-4">
        <ul className="flex flex-col gap-1 px-2">
          <li>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded text-sm text-gray-300 hover:text-white hover:bg-[#2c3338] transition-colors">
              <LayoutDashboard size={18} /> Dashboard
            </button>
          </li>
          <li className="mt-4 mb-2 px-3 text-[10px] uppercase tracking-widest text-gray-500 font-bold">Content</li>
          <li>
            <button onClick={() => setActiveTab('projects')} className={`w-full flex items-center gap-3 px-3 py-2 rounded text-sm transition-colors ${activeTab === 'projects' ? 'bg-[#10b981] text-white' : 'text-gray-300 hover:text-white hover:bg-[#2c3338]'}`}>
              <FolderKanban size={18} /> Projects
            </button>
          </li>
          <li>
            <button onClick={() => setActiveTab('products')} className={`w-full flex items-center gap-3 px-3 py-2 rounded text-sm transition-colors ${activeTab === 'products' ? 'bg-[#10b981] text-white' : 'text-gray-300 hover:text-white hover:bg-[#2c3338]'}`}>
              <ShoppingBag size={18} /> Products
            </button>
          </li>
          <li>
            <button onClick={() => setActiveTab('courses')} className={`w-full flex items-center gap-3 px-3 py-2 rounded text-sm transition-colors ${activeTab === 'courses' ? 'bg-[#10b981] text-white' : 'text-gray-300 hover:text-white hover:bg-[#2c3338]'}`}>
              <BookOpen size={18} /> Courses
            </button>
          </li>
          <li>
            <button onClick={() => setActiveTab('publications')} className={`w-full flex items-center gap-3 px-3 py-2 rounded text-sm transition-colors ${activeTab === 'publications' ? 'bg-[#10b981] text-white' : 'text-gray-300 hover:text-white hover:bg-[#2c3338]'}`}>
              <FileText size={18} /> Publications
            </button>
          </li>
          <li>
            <button onClick={() => setActiveTab('news')} className={`w-full flex items-center gap-3 px-3 py-2 rounded text-sm transition-colors ${activeTab === 'news' ? 'bg-[#10b981] text-white' : 'text-gray-300 hover:text-white hover:bg-[#2c3338]'}`}>
              <FileText size={18} /> News
            </button>
          </li>
          <li>
            <button onClick={() => setActiveTab('newsletter')} className={`w-full flex items-center gap-3 px-3 py-2 rounded text-sm transition-colors ${activeTab === 'newsletter' ? 'bg-[#10b981] text-white' : 'text-gray-300 hover:text-white hover:bg-[#2c3338]'}`}>
              <Plus size={18} /> Newsletter
            </button>
          </li>
          <li>
            <button onClick={() => setActiveTab('about')} className={`w-full flex items-center gap-3 px-3 py-2 rounded text-sm transition-colors ${activeTab === 'about' ? 'bg-[#10b981] text-white' : 'text-gray-300 hover:text-white hover:bg-[#2c3338]'}`}>
              <FileText size={18} /> Edit About
            </button>
          </li>
        </ul>
      </nav>
      
      <div className="p-4 border-t border-white/10">
        <Link to="/" className="flex items-center gap-3 px-3 py-2 rounded text-sm text-gray-400 hover:text-white hover:bg-[#2c3338] transition-colors">
          <LogOut size={18} /> Back to Site
        </Link>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
