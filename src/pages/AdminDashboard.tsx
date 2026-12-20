import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/AuthService';
import { dataService } from '../services/DataService';
import { LayoutDashboard, Edit, Trash2, Plus, User } from 'lucide-react';
import DashboardSidebar from '../components/admin/DashboardSidebar';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('projects');
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    await dataService.init();
    
    let items: any[] = [];
    if (activeTab === 'projects') items = dataService.getProjects();
    if (activeTab === 'products') items = dataService.getProducts();
    if (activeTab === 'news') items = dataService.getNews();
    if (activeTab === 'courses') items = dataService.getCourses();
    if (activeTab === 'publications') items = dataService.getPublications();
    if (activeTab === 'modules') items = dataService.getModules();
    if (activeTab === 'newsletter') items = dataService.getSubscribers();
    
    setData(items);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const handleDelete = async (id: number | string, type?: string) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      await dataService.deleteItem(type || activeTab, id);
      loadData();
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/adminpage/login');
  };

  const renderGridContent = () => {
    if (activeTab === 'newsletter') {
      const subscribers = data;
      return (
        <div className="p-8">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden text-black">
             <div className="p-6 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
                <h4 className="font-bold text-gray-800">Active Subscribers</h4>
                <span className="text-[10px] bg-accent/10 text-accent px-3 py-1 rounded-full font-bold">{subscribers.length} TOTAL</span>
             </div>
             <div className="divide-y divide-gray-100">
                {subscribers.map((sub: any) => (
                  <div key={sub.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                     <span className="text-sm font-medium">{sub.email}</span>
                     <button onClick={() => dataService.deleteItem('subscribers', sub.id).then(loadData)} className="text-red-500 hover:text-red-700 text-[10px] font-bold uppercase tracking-widest">Remove</button>
                  </div>
                ))}
             </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'about') {
      const about = dataService.getAbout();
      return (
        <div className="p-8 max-w-5xl mx-auto">
          <div className="bg-white border border-gray-200 rounded-[2.5rem] p-12 text-black shadow-xl relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -mr-32 -mt-32" />
            
            <div className="relative z-10 flex flex-col md:flex-row gap-12">
              <div className="flex-1 space-y-8">
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[4px] text-accent mb-4">Main Content</h4>
                  <h3 className="text-3xl font-display font-bold mb-6">About Page</h3>
                  <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                    <div 
                      className="text-sm text-gray-600 leading-relaxed ql-editor"
                      dangerouslySetInnerHTML={{ __html: about?.desc || 'No description set.' }}
                    />
                  </div>
                </div>

                <Link to="/adminpage/editor/about/0" className="inline-flex items-center gap-3 bg-accent text-white px-10 py-4 rounded-full text-[10px] font-bold uppercase tracking-[2px] hover:bg-accent/80 transition-all shadow-lg shadow-accent/20">
                   <Edit size={16} /> Edit All Information
                </Link>
              </div>

              <div className="w-full md:w-80 space-y-8">
                <div className="space-y-6">
                   <h4 className="text-[10px] font-bold uppercase tracking-[4px] text-gray-400">Office Locations</h4>
                   
                   <div className="p-6 bg-white border border-gray-100 rounded-3xl shadow-sm">
                      <p className="text-[10px] font-bold text-accent uppercase mb-2">London Office</p>
                      <p className="text-sm font-bold text-gray-900 mb-1">{about?.lonTitle}</p>
                      <p className="text-xs text-gray-500 leading-relaxed">{about?.lonAddr1}<br/>{about?.lonAddr2}</p>
                   </div>

                   <div className="p-6 bg-white border border-gray-100 rounded-3xl shadow-sm">
                      <p className="text-[10px] font-bold text-accent uppercase mb-2">Haifa Office</p>
                      <p className="text-sm font-bold text-gray-900 mb-1">{about?.haiTitle}</p>
                      <p className="text-xs text-gray-500 leading-relaxed">{about?.haiAddr1}<br/>{about?.haiAddr2}</p>
                   </div>
                </div>

                <div className="space-y-6 pt-4">
                   <h4 className="text-[10px] font-bold uppercase tracking-[4px] text-gray-400">Team Members</h4>
                   <div className="flex flex-wrap gap-2">
                      {about?.team?.map((m: any, i: number) => (
                        <div key={i} className="flex items-center gap-2 bg-gray-50 border border-gray-100 px-3 py-2 rounded-2xl">
                           <div className="w-6 h-6 rounded-full overflow-hidden bg-gray-200">
                             {m.img && <img src={m.img} className="w-full h-full object-cover" alt="" />}
                           </div>
                           <span className="text-[9px] font-bold text-gray-700">{m.name}</span>
                        </div>
                      ))}
                      {(!about?.team || about.team.length === 0) && <p className="text-[10px] italic text-gray-400">No team members added.</p>}
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }


    return (
      <div className="p-8">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-display font-bold text-gray-900 capitalize">{activeTab}</h1>
          <Link to={`/adminpage/editor/${activeTab}/new`} className="bg-accent text-white px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-accent/80 transition-all shadow-lg shadow-accent/20">
            <Plus size={16} /> Add New {activeTab.slice(0, -1)}
          </Link>
        </div>

        {loading ? (
          <div className="py-40 text-center text-gray-400 font-display animate-pulse">Loading collection...</div>
        ) : data.length === 0 ? (
          <div className="py-40 border-2 border-dashed border-gray-200 rounded-3xl text-center text-gray-400">No {activeTab} found. Click "Add New" to begin.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {data.map((item, i) => (
              <div key={item.id || i} className="group bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 flex flex-col">
                <div className="aspect-[16/11] bg-gray-50 relative overflow-hidden flex items-center justify-center">
                  {(item.image || item.thumb) ? (
                    <img src={item.image || item.thumb} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-200 bg-gray-50/50"><LayoutDashboard size={40} /></div>
                  )}
                  
                  {/* Action Bar - Always Visible */}
                  <div className="absolute inset-0 bg-black/5 flex items-center justify-center pointer-events-none">
                    <div className="flex items-center justify-center gap-4 pointer-events-auto">
                      <button 
                        onClick={() => navigate(`/adminpage/editor/${activeTab}/${item.id}`)} 
                        className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-gray-800 hover:bg-accent hover:text-white transition-all shadow-2xl"
                        title="Edit Item"
                      >
                        <Edit size={20} />
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id)} 
                        className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-2xl"
                        title="Delete Item"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>

                  <div className="absolute top-6 left-6">
                    <span className="bg-white/90 backdrop-blur-md text-[9px] font-bold uppercase tracking-widest text-gray-800 px-4 py-2 rounded-full shadow-sm">{item.category || activeTab}</span>
                  </div>
                </div>

                  <div className="p-8 flex-1 flex flex-col">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 leading-tight mb-2">{item.title}</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-6">{item.year || item.status || item.tag || 'Active Item'}</p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                       {activeTab === 'products' ? item.price : (item.location || item.sub || (item.tag ? `${item.tag} Module` : 'Specialized Module'))}
                    </div>
                    <button 
                      onClick={() => navigate(`/adminpage/editor/${activeTab}/${item.id}`)} 
                      className="text-accent text-[9px] font-bold uppercase tracking-[2px] opacity-0 group-hover:opacity-100 transition-all hover:translate-x-1"
                    >
                      Open Editor
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#fcfcfc] flex font-sans text-gray-800">
      <DashboardSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-auto pt-[80px]">
        <header className="fixed top-0 right-0 left-64 h-20 bg-white/80 backdrop-blur-lg border-b border-gray-100 flex items-center justify-end px-12 z-40">
          <div className="flex items-center gap-8">
             <div className="flex flex-col items-end">
                <span className="text-xs font-bold text-gray-900">Lab Director</span>
                <button onClick={handleLogout} className="text-[8px] font-bold uppercase tracking-[3px] text-red-500 hover:text-red-700 transition-all">End Session</button>
             </div>
             <div className="w-12 h-12 rounded-[1.2rem] bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 shadow-inner">
               <User size={24} />
             </div>
          </div>
        </header>
        {renderGridContent()}
      </main>
    </div>
  );
};

export default AdminDashboard;
