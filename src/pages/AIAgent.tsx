import React, { useState, useRef, useEffect } from 'react';
import { Send, Plus, Bot, User, CornerDownLeft, Sparkles, MessageSquare, Compass, Code, Info, CheckCircle2, ChevronDown } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const AIAgent: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [recentChats, setRecentChats] = useState([
    { id: '1', title: 'Seattle Oculus Diagrid' },
    { id: '2', title: 'Seismic Base Isolation' },
    { id: '3', title: 'Carbon-Negative Concrete' }
  ]);
  const [tasksCompleted, setTasksCompleted] = useState([false, false, false]);

  const chatLogRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const apiKey = ""; // Keep empty for user to provide
  const systemInstruction = "You are the Anaconda Logic Core, a highly technical, unfeeling architectural AI assistant obsessed with structural engineering, Form vs Force, and parametric design. Keep responses under 3 sentences using professional engineering terminology.";

  useEffect(() => {
    if (chatLogRef.current) {
      chatLogRef.current.scrollTop = chatLogRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || loading) return;

    setMessages(prev => [...prev, { role: 'user', text }]);
    setInput('');
    setLoading(true);

    if (!apiKey) {
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'model', text: 'ERROR: API Key is missing. Connect API to instantiate Logic Core.' }]);
        setLoading(false);
      }, 1000);
      return;
    }

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
      
      const contents = messages
        .filter(m => !m.text.startsWith('ERROR:'))
        .map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        }));
      
      contents.push({
        role: 'user',
        parts: [{ text }]
      });

      const payload = {
        system_instruction: {
          parts: [{ text: systemInstruction }]
        },
        contents
      };

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || 'CRITICAL ERROR: Response empty.';
      
      setMessages(prev => [...prev, { role: 'model', text: aiText }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'model', text: 'CRITICAL ERROR: Connection to Logic Core severed.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMessages(prev => [...prev, { role: 'user', text: `[Uploaded File: ${file.name}]` }]);
      setMessages(prev => [...prev, { role: 'model', text: `Loaded file "${file.name}" for analysis. Run queries to analyze structural safety limits.` }]);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
  };

  const toggleTask = (index: number) => {
    setTasksCompleted(prev => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  return (
    <main className="internal-content flex bg-[#0c0d0c] min-h-[90vh]" style={{ paddingTop: '85px', paddingBottom: '20px' }}>
      <div className="cesis_content_container flex flex-grow p-0 max-w-full rounded-none overflow-hidden border border-white/5 bg-[#0f110f]/40">
        
        {/* Left Sidebar */}
        <aside className="w-64 border-r border-white/5 bg-[#0a0b0a] flex flex-col justify-between shrink-0 hidden md:flex">
          <div className="p-4 flex flex-col gap-6">
            
            {/* New Chat Button */}
            <button 
              onClick={handleNewChat}
              className="w-full flex items-center justify-center gap-2 border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.04] py-2.5 rounded-xl text-white text-xs font-semibold font-mono tracking-wider uppercase transition-all"
            >
              <Plus size={14} /> New Query
            </button>

            {/* Nav Menu */}
            <div className="flex flex-col gap-1 text-white/50 text-xs font-mono">
              <span className="px-3 py-1 text-[9px] uppercase tracking-widest text-white/25">Navigation</span>
              <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-white bg-white/[0.03] transition-colors text-left">
                <MessageSquare size={14} className="text-[#10b981]" /> Core Terminal
              </button>
              <button className="flex items-center gap-3 px-3 py-2 rounded-lg hover:text-white hover:bg-white/[0.02] transition-colors text-left">
                <Compass size={14} /> System Specs
              </button>
            </div>

            {/* Recents */}
            <div className="flex flex-col gap-1">
              <span className="px-3 py-1 text-[9px] uppercase tracking-widest text-white/25 font-mono">Recents</span>
              {recentChats.map(c => (
                <button 
                  key={c.id} 
                  onClick={() => handleSend(`Load chat session: ${c.title}`)}
                  className="px-3 py-1.5 rounded-lg text-xs text-white/45 hover:text-white/80 hover:bg-white/[0.01] transition-all text-left truncate font-mono"
                >
                  {c.title}
                </button>
              ))}
            </div>
          </div>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-white/5 flex items-center gap-3 bg-[#080908]">
            <div className="w-7 h-7 rounded-lg bg-[#10b981]/10 flex items-center justify-center text-[#10b981] font-mono text-xs font-bold">
              E
            </div>
            <div>
              <p className="text-xs font-semibold text-white/80 font-mono">Engineer</p>
              <p className="text-[10px] text-white/30 font-mono">System operator</p>
            </div>
          </div>
        </aside>

        {/* Main Chat/Welcome Area */}
        <section className="flex-grow flex flex-col justify-between relative min-h-[500px]">
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
          />

          {messages.length === 0 ? (
            /* WELCOME VIEW (Inspired by Claude's interface) */
            <div className="flex-grow flex flex-col items-center justify-center px-6 py-12 max-w-2xl mx-auto w-full">
              
              {/* Star Logo and Welcome Title */}
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center text-[#10b981]">
                  <Sparkles size={24} className="animate-pulse" />
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-medium text-white/90">
                  Back at it, Engineer
                </h1>
              </div>

              {/* Central Input Box */}
              <div className="w-full bg-[#141614] border border-white/10 rounded-2xl shadow-xl focus-within:border-[#10b981] transition-colors p-4 flex flex-col gap-3">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Ask the Logic Core or drop custom script parameters..."
                  rows={3}
                  className="w-full bg-transparent outline-none resize-none text-white text-sm placeholder-white/20 leading-relaxed font-mono"
                />
                
                <div className="flex items-center justify-between border-t border-white/5 pt-3">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={handleUploadClick}
                      className="p-1.5 text-white/40 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                      title="Attach File"
                    >
                      <Plus size={18} />
                    </button>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/5 text-[10px] text-white/60 font-mono">
                      <span>Anaconda 2.5 Flash</span>
                      <ChevronDown size={10} />
                    </div>
                  </div>
                  <button 
                    onClick={() => handleSend()}
                    disabled={!input.trim()}
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white text-white hover:text-black disabled:opacity-30 disabled:hover:bg-white/5 disabled:hover:text-white transition-all flex items-center justify-center"
                  >
                    <Send size={14} />
                  </button>
                </div>
              </div>

              {/* Quick Action Badges */}
              <div className="flex flex-wrap gap-2.5 justify-center mt-6">
                {[
                  { label: 'Optimize Diagrid', icon: Sparkles },
                  { label: 'Seismic Dampers', icon: Compass },
                  { label: 'FEA Scripting', icon: Code },
                  { label: 'Base Isolation', icon: Info }
                ].map((item, idx) => (
                  <button 
                    key={idx}
                    onClick={() => handleSend(`Help me design and optimize a system for: ${item.label}`)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] text-xs text-white/75 hover:text-white transition-all"
                  >
                    <item.icon size={12} className="text-[#10b981]" />
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Onboarding Tasks list */}
              <div className="w-full mt-12 border-t border-white/5 pt-8">
                <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-4 font-mono">Get setup with Logic Core <span className="text-[#10b981]">{tasksCompleted.filter(Boolean).length} of 3 completed</span></p>
                <div className="flex flex-col gap-2.5">
                  {[
                    'Upload seismic stress limits for high-rise base isolation.',
                    'Initiate lateral load simulation (wind + base shear).',
                    'Configure computational node solver settings.'
                  ].map((task, idx) => (
                    <div 
                      key={idx}
                      onClick={() => toggleTask(idx)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 cursor-pointer transition-all"
                    >
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                        tasksCompleted[idx] 
                          ? 'border-[#10b981] bg-[#10b981]/10 text-[#10b981]' 
                          : 'border-white/20'
                      }`}>
                        {tasksCompleted[idx] && <CheckCircle2 size={12} />}
                      </div>
                      <span className={`text-xs transition-colors ${tasksCompleted[idx] ? 'text-white/30 line-through' : 'text-white/80'}`}>
                        {task}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            /* ACTIVE CHAT FEED VIEW */
            <div className="flex-grow flex flex-col h-[550px] justify-between">
              {/* Chat log feed */}
              <div 
                ref={chatLogRef}
                className="flex-grow overflow-y-auto px-8 py-6 flex flex-col gap-6 scrollbar-thin"
              >
                {messages.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`flex gap-4 items-start ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                      msg.role === 'user'
                        ? 'bg-white text-black border-white/10'
                        : 'bg-white/[0.02] text-[#10b981] border-white/5'
                    }`}>
                      {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                    </div>

                    <div className={`max-w-[75%] px-5 py-3.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-white text-black rounded-tr-none'
                        : 'bg-white/[0.02] border border-white/5 text-white/90 rounded-tl-none font-mono'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-lg bg-white/[0.02] text-[#10b981] border border-white/5 flex items-center justify-center shrink-0">
                      <Bot size={14} />
                    </div>
                    <div className="bg-white/[0.02] border border-white/5 px-5 py-3.5 rounded-2xl rounded-tl-none flex gap-1.5 items-center">
                      <div className="w-1.5 h-1.5 bg-[#10b981] rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                      <div className="w-1.5 h-1.5 bg-[#10b981] rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                      <div className="w-1.5 h-1.5 bg-[#10b981] rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input Bar */}
              <div className="p-6 bg-white/[0.01] border-t border-white/5">
                <div className="flex items-center gap-3 border border-white/10 hover:border-white/20 focus-within:border-[#10b981] bg-black/40 rounded-2xl px-4 py-3 transition-colors max-w-2xl mx-auto w-full">
                  <button 
                    onClick={handleUploadClick}
                    className="text-white/40 hover:text-white transition-colors flex items-center justify-center"
                  >
                    <Plus size={18} />
                  </button>

                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Query Logic Core..."
                    className="flex-grow bg-transparent outline-none text-white text-sm placeholder-white/30 font-mono"
                  />

                  <button 
                    onClick={() => handleSend()}
                    disabled={loading || !input.trim()}
                    className="text-white/40 hover:text-white disabled:text-white/10 transition-colors flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest"
                  >
                    Send <CornerDownLeft size={12} />
                  </button>
                </div>
              </div>
            </div>
          )}

        </section>
      </div>
    </main>
  );
};

export default AIAgent;
