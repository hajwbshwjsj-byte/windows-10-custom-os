import React, { useState, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { Search, Wifi, Volume2, Battery, ChevronUp, MessageSquare, Shield } from 'lucide-react';
import { APPS } from '../../utils/apps';
import * as Icons from 'lucide-react';

export default function Taskbar() {
  const { 
    windows, 
    activeWindowId, 
    openApp, 
    minimizeWindow, 
    restoreWindow, 
    focusWindow, 
    toggleStartMenu, 
    systemState,
    toggleCalendar,
    toggleActionCenter
  } = useOS();

  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString([], { month: 'numeric', day: 'numeric', year: 'numeric' });
  };

  // Group windows by app
  const openApps = Array.from(new Set(windows.map(w => w.appId)));
  
  // Pinned apps (subset of installed)
  const pinnedApps = ['browser', 'store', 'terminal', 'vscode'];
  
  // Combine pinned and open, unique
  const taskbarApps = Array.from(new Set([...pinnedApps, ...openApps]));

  const handleAppClick = (appId: string) => {
    const appWindows = windows.filter(w => w.appId === appId);
    
    if (appWindows.length === 0) {
      openApp(appId);
    } else if (appWindows.length === 1) {
      const w = appWindows[0];
      if (w.isMinimized) {
        restoreWindow(w.id);
      } else if (activeWindowId === w.id) {
        minimizeWindow(w.id);
      } else {
        focusWindow(w.id);
      }
    } else {
      // Multiple windows logic (simplified: just focus last active)
      const w = appWindows[appWindows.length - 1]; // Naive
      if (w.isMinimized) restoreWindow(w.id);
      else focusWindow(w.id);
    }
  };

  return (
    <div className="h-12 bg-[#eeeeee]/90 dark:bg-[#1e1e1e]/95 backdrop-blur-md border-t border-white/20 flex items-center justify-between px-2 absolute bottom-0 w-full z-[9999]">
      <div className="flex items-center h-full gap-1">
        {/* Start Button */}
        <button 
          onClick={toggleStartMenu}
          className={`h-10 w-10 flex items-center justify-center hover:bg-white/10 rounded-sm transition-colors ${systemState.isStartMenuOpen ? 'bg-white/10' : ''}`}
        >
          <svg width="20" height="20" viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 12.402L35.2 7.634V43.066H0V12.402ZM0 47.934H35.2V83.366L0 78.598V47.934ZM39.6 6.998L88 0V43.066H39.6V6.998ZM39.6 47.934H88V91L39.6 84.002V47.934Z" fill={systemState.theme === 'dark' ? 'white' : '#0078D7'}/>
          </svg>
        </button>

        {/* Search Box */}
        <div className="h-8 w-64 bg-white dark:bg-white/10 border border-gray-400/30 dark:border-none rounded-sm flex items-center px-3 mx-2 hidden md:flex">
          <Search size={16} className="text-gray-500 dark:text-gray-300 mr-2" />
          <span className="text-sm text-gray-500 dark:text-gray-300">Type here to search</span>
        </div>
        <button className="md:hidden h-10 w-10 flex items-center justify-center hover:bg-white/10 rounded-sm">
           <Search size={18} className="text-black dark:text-white" />
        </button>

        {/* Task View / Cortana placeholders */}
        <div className="w-[1px] h-6 bg-gray-400/30 mx-1"></div>

        {/* App Icons */}
        <div className="flex items-center gap-1 h-full">
          {taskbarApps.map(appId => {
            const app = APPS[appId];
            if (!app) return null;
            const isOpen = windows.some(w => w.appId === appId);
            const isActive = windows.some(w => w.appId === appId && w.id === activeWindowId && !w.isMinimized);
            
            // Dynamic Icon Component
            const IconComponent = (Icons as any)[app.icon] || Icons.Box;

            return (
              <button
                key={appId}
                onClick={() => handleAppClick(appId)}
                className={`h-10 w-10 flex items-center justify-center rounded-sm transition-all relative group hover:bg-white/10 ${isActive ? 'bg-white/10' : ''}`}
              >
                <IconComponent size={22} className={isOpen ? 'text-blue-400' : 'text-gray-600 dark:text-gray-300'} />
                
                {/* Active Indicator */}
                {isOpen && (
                  <div className={`absolute bottom-0 h-[3px] transition-all rounded-full ${isActive ? 'w-full bg-blue-500' : 'w-2 bg-gray-400 group-hover:w-full'}`}></div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* System Tray */}
      <div className="flex items-center h-full gap-1">
        <div className="flex items-center px-1 hover:bg-white/10 rounded-sm h-full cursor-default">
          <ChevronUp size={16} className="text-black dark:text-white" />
        </div>
        
        <div 
          className="flex items-center px-1 hover:bg-white/10 rounded-sm h-full cursor-pointer"
          onClick={() => openApp('security')}
          title="Windows Security - Actions Recommended"
        >
          <Shield size={16} className="text-black dark:text-white" />
          <div className="w-2 h-2 bg-green-500 rounded-full absolute bottom-2 right-2 border border-[#eeeeee] dark:border-[#1e1e1e]"></div>
        </div>

        <div className="flex items-center gap-2 px-2 hover:bg-white/10 rounded-sm h-full cursor-default">
          <Wifi size={18} className="text-black dark:text-white" />
          <Volume2 size={18} className="text-black dark:text-white" />
          <Battery size={18} className="text-black dark:text-white" />
        </div>

        <div 
          className="flex flex-col items-end justify-center px-2 hover:bg-white/10 rounded-sm h-full cursor-default min-w-[70px]"
          onClick={toggleCalendar}
        >
          <span className="text-xs text-black dark:text-white leading-tight">{formatTime(time)}</span>
          <span className="text-xs text-black dark:text-white leading-tight">{formatDate(time)}</span>
        </div>

        <button 
          className="h-full w-10 flex items-center justify-center hover:bg-white/10 rounded-sm"
          onClick={toggleActionCenter}
        >
          <MessageSquare size={18} className="text-black dark:text-white" />
        </button>
        
        <div className="w-1 h-full border-l border-gray-500/30 ml-1 hover:bg-white/20 cursor-pointer" onClick={() => {
          // Show desktop logic
        }}></div>
      </div>
    </div>
  );
}
