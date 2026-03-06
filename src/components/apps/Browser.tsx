import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Home, Star, MoreVertical, Search, ShieldAlert } from 'lucide-react';

interface BrowserProps {
  initialUrl?: string;
}

export default function Browser({ initialUrl }: BrowserProps) {
  const defaultUrl = 'https://www.google.com/webhp?igu=1';
  const [url, setUrl] = useState(initialUrl || defaultUrl);
  const [inputUrl, setInputUrl] = useState(initialUrl || 'https://www.google.com');
  const [history, setHistory] = useState<string[]>([initialUrl || defaultUrl]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [useProxy, setUseProxy] = useState(true);

  useEffect(() => {
    if (initialUrl) {
      setUrl(initialUrl);
      setInputUrl(initialUrl);
      setHistory([initialUrl]);
      setHistoryIndex(0);
    }
  }, [initialUrl]);

  const getDisplayUrl = (target: string) => {
    if (target.startsWith('https://www.google.com/webhp?igu=1')) return 'https://www.google.com';
    return target;
  };

  const navigate = (target: string) => {
    let finalUrl = target;
    if (!finalUrl.startsWith('http')) {
      if (finalUrl.includes('.')) {
        finalUrl = `https://${finalUrl}`;
      } else {
        finalUrl = `https://www.google.com/search?q=${encodeURIComponent(finalUrl)}&igu=1`;
      }
    }
    
    setInputUrl(finalUrl);
    setUrl(finalUrl);
    setHistory([...history.slice(0, historyIndex + 1), finalUrl]);
    setHistoryIndex(historyIndex + 1);
  };

  const handleNavigate = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(inputUrl);
  };

  const goBack = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setUrl(history[historyIndex - 1]);
      setInputUrl(history[historyIndex - 1]);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setUrl(history[historyIndex + 1]);
      setInputUrl(history[historyIndex + 1]);
    }
  };

  // Helper to determine if we should try to proxy
  // Note: Many sites block iframes via X-Frame-Options. 
  // We can try to use a public proxy for some, but it's not perfect.
  // For this demo, we'll just render the URL directly, but if the user toggles "Proxy Mode", we use a service.
  const renderUrl = useProxy && !url.includes('google.com') 
    ? `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}` 
    : url;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#2b2b2b]">
      {/* Chrome-like Toolbar */}
      <div className="h-10 bg-[#f3f3f3] dark:bg-[#3c3c3c] flex items-center px-2 gap-2 border-b border-gray-300 dark:border-black/20">
        <div className="flex gap-1">
          <button onClick={goBack} disabled={historyIndex === 0} className="p-1 hover:bg-gray-200 dark:hover:bg-white/10 rounded-full disabled:opacity-30">
            <ArrowLeft size={16} className="text-gray-600 dark:text-gray-300" />
          </button>
          <button onClick={goForward} disabled={historyIndex === history.length - 1} className="p-1 hover:bg-gray-200 dark:hover:bg-white/10 rounded-full disabled:opacity-30">
            <ArrowRight size={16} className="text-gray-600 dark:text-gray-300" />
          </button>
          <button onClick={() => setUrl(url)} className="p-1 hover:bg-gray-200 dark:hover:bg-white/10 rounded-full">
            <RotateCw size={16} className="text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        <form onSubmit={handleNavigate} className="flex-1">
          <div className="bg-white dark:bg-[#2b2b2b] h-7 rounded-full border border-gray-300 dark:border-none flex items-center px-3 focus-within:ring-2 ring-blue-400">
            <Search size={14} className="text-gray-400 mr-2" />
            <input 
              type="text" 
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              className="flex-1 bg-transparent outline-none text-sm text-gray-700 dark:text-gray-200"
              onFocus={(e) => e.target.select()}
            />
            <Star size={14} className="text-gray-400 ml-2 cursor-pointer hover:text-yellow-400" />
          </div>
        </form>

        <div className="flex gap-2 items-center">
           <button 
             onClick={() => setUseProxy(!useProxy)} 
             className={`p-1 rounded-full ${useProxy ? 'bg-green-100 text-green-600' : 'hover:bg-gray-200 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300'}`}
             title={useProxy ? "Proxy Enabled (May fix connection issues)" : "Enable Proxy (Fixes 'Refused to connect')"}
           >
             <ShieldAlert size={16} />
           </button>
           <button className="p-1 hover:bg-gray-200 dark:hover:bg-white/10 rounded-full">
             <MoreVertical size={16} className="text-gray-600 dark:text-gray-300" />
           </button>
        </div>
      </div>

      {/* Bookmarks Bar (Mock) */}
      <div className="h-7 bg-[#f3f3f3] dark:bg-[#3c3c3c] flex items-center px-2 gap-4 border-b border-gray-300 dark:border-black/20 text-xs text-gray-600 dark:text-gray-300">
        <div className="flex items-center gap-1 hover:bg-gray-200 dark:hover:bg-white/10 px-2 py-0.5 rounded-full cursor-pointer" onClick={() => navigate('https://www.google.com/webhp?igu=1')}>
          <img src="https://www.google.com/favicon.ico" className="w-3 h-3" alt="" />
          <span>Google</span>
        </div>
        <div className="flex items-center gap-1 hover:bg-gray-200 dark:hover:bg-white/10 px-2 py-0.5 rounded-full cursor-pointer" onClick={() => navigate('https://www.wikipedia.org')}>
          <img src="https://www.wikipedia.org/static/favicon/wikipedia.ico" className="w-3 h-3" alt="" />
          <span>Wikipedia</span>
        </div>
        <div className="flex items-center gap-1 hover:bg-gray-200 dark:hover:bg-white/10 px-2 py-0.5 rounded-full cursor-pointer" onClick={() => navigate('https://www.bing.com')}>
          <img src="https://www.bing.com/favicon.ico" className="w-3 h-3" alt="" />
          <span>Bing</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 relative bg-white">
        {useProxy && (
          <div className="absolute top-0 left-0 w-full bg-yellow-100 text-yellow-800 text-xs p-1 text-center z-10">
            Using proxy to bypass connection restrictions. Some sites may not load correctly.
          </div>
        )}
        <iframe 
          src={renderUrl} 
          className="w-full h-full border-none" 
          title="Browser Content"
          sandbox="allow-same-origin allow-scripts allow-forms"
        />
      </div>
    </div>
  );
}
