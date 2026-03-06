import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useOS } from '../../context/OSContext';
import { APPS, APP_LIST } from '../../utils/apps';
import * as Icons from 'lucide-react';
import { Power, Settings, User, FileText, Image, List } from 'lucide-react';

export default function StartMenu() {
  const { systemState, toggleStartMenu, openApp } = useOS();

  if (!systemState.isStartMenuOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute bottom-12 left-0 w-[640px] h-[500px] bg-[#1e1e1e]/95 backdrop-blur-xl border border-white/10 shadow-2xl z-[9998] flex text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sidebar Actions */}
        <div className="w-12 flex flex-col justify-end items-center pb-2 gap-4 h-full bg-black/20">
          <button className="p-2 hover:bg-white/10 rounded-sm transition-colors" title="User">
            <User size={18} className="text-gray-300" />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-sm transition-colors" title="Documents">
            <FileText size={18} className="text-gray-300" />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-sm transition-colors" title="Pictures">
            <Image size={18} className="text-gray-300" />
          </button>
          <button 
            className="p-2 hover:bg-white/10 rounded-sm transition-colors" 
            title="Settings"
            onClick={() => { openApp('settings'); toggleStartMenu(); }}
          >
            <Settings size={18} className="text-gray-300" />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-sm transition-colors" title="Power">
            <Power size={18} className="text-gray-300" />
          </button>
        </div>

        {/* App List */}
        <div className="w-64 h-full overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-gray-600">
          <h3 className="text-xs font-semibold text-gray-400 mb-2 px-2">All Apps</h3>
          <div className="flex flex-col gap-1">
            {APP_LIST.sort((a, b) => a.title.localeCompare(b.title)).map(app => {
              const IconComponent = (Icons as any)[app.icon] || Icons.Box;
              return (
                <button
                  key={app.id}
                  onClick={() => { openApp(app.id); toggleStartMenu(); }}
                  className="flex items-center gap-3 px-2 py-2 hover:bg-white/10 rounded-sm transition-colors text-left"
                >
                  <div className="w-6 h-6 bg-blue-500 flex items-center justify-center rounded-sm">
                    <IconComponent size={14} className="text-white" />
                  </div>
                  <span className="text-sm">{app.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tiles Area */}
        <div className="flex-1 p-4 overflow-y-auto">
          <h3 className="text-xs font-semibold text-gray-400 mb-2">Productivity</h3>
          <div className="grid grid-cols-3 gap-2">
            {/* Mock Tiles */}
            <div 
              className="bg-[#0078D7] aspect-square p-2 flex flex-col justify-between hover:outline outline-2 outline-white/50 cursor-pointer"
              onClick={() => { openApp('browser'); toggleStartMenu(); }}
            >
              <Icons.Globe size={24} className="mx-auto mt-4" />
              <span className="text-xs font-medium">Edge</span>
            </div>
            
            <div 
              className="bg-[#0078D7] aspect-square p-2 flex flex-col justify-between hover:outline outline-2 outline-white/50 cursor-pointer"
              onClick={() => { openApp('store'); toggleStartMenu(); }}
            >
              <Icons.ShoppingBag size={24} className="mx-auto mt-4" />
              <span className="text-xs font-medium">Store</span>
            </div>

            <div 
              className="bg-[#2b2b2b] aspect-square p-2 flex flex-col justify-between hover:outline outline-2 outline-white/50 cursor-pointer"
              onClick={() => { openApp('calculator'); toggleStartMenu(); }}
            >
              <Icons.Calculator size={24} className="mx-auto mt-4" />
              <span className="text-xs font-medium">Calculator</span>
            </div>
            
            <div className="bg-[#d13438] col-span-2 aspect-[2/1] p-3 flex flex-col justify-between hover:outline outline-2 outline-white/50 cursor-pointer">
              <span className="text-xs font-medium">Mail</span>
              <div className="text-sm">No new messages</div>
              <span className="text-xs opacity-70">Outlook</span>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
