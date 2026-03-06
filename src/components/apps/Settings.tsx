import React from 'react';
import { useOS } from '../../context/OSContext';
import { Monitor, Volume2, Moon, Sun, Image as ImageIcon } from 'lucide-react';

export default function Settings() {
  const { systemState, setSystemState } = useOS() as any; // Quick hack for setSystemState, should expose it in context properly

  const wallpapers = [
    'url("https://4kwallpapers.com/images/wallpapers/windows-10-hero-blue-background-microsoft-official-3840x2160-184.jpg")',
    'url("https://images.hdqwalls.com/wallpapers/windows-10-light-4k-8k.jpg")',
    'url("https://images.unsplash.com/photo-1579546929518-9e396f3cc809?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1920")',
    'url("https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1920")',
  ];

  return (
    <div className="h-full flex bg-[#f0f0f0] dark:bg-[#202020] text-black dark:text-white">
      {/* Sidebar */}
      <div className="w-64 bg-[#e6e6e6] dark:bg-[#2b2b2b] p-4 flex flex-col gap-1">
        <div className="flex items-center gap-3 p-2 hover:bg-white/50 dark:hover:bg-white/10 rounded-sm cursor-pointer bg-white/50 dark:bg-white/10">
          <Monitor size={18} />
          <span>System</span>
        </div>
        <div className="flex items-center gap-3 p-2 hover:bg-white/50 dark:hover:bg-white/10 rounded-sm cursor-pointer">
          <ImageIcon size={18} />
          <span>Personalization</span>
        </div>
        <div className="flex items-center gap-3 p-2 hover:bg-white/50 dark:hover:bg-white/10 rounded-sm cursor-pointer">
          <Volume2 size={18} />
          <span>Sound</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-2xl font-light mb-6">Personalization</h1>
        
        <div className="mb-8">
          <h2 className="text-sm font-semibold mb-3">Background</h2>
          <div className="grid grid-cols-2 gap-4">
            {wallpapers.map((wp, i) => (
              <div 
                key={i}
                className={`aspect-video rounded-md cursor-pointer border-2 ${systemState.wallpaper === wp ? 'border-blue-500' : 'border-transparent hover:border-gray-400'}`}
                style={{ backgroundImage: wp, backgroundSize: 'cover' }}
                onClick={() => setSystemState((prev: any) => ({ ...prev, wallpaper: wp }))}
              />
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-sm font-semibold mb-3">Theme</h2>
          <div className="flex gap-4">
            <button 
              onClick={() => setSystemState((prev: any) => ({ ...prev, theme: 'light' }))}
              className={`flex-1 p-4 rounded border-2 ${systemState.theme === 'light' ? 'border-blue-500 bg-white' : 'border-gray-300 bg-gray-100 hover:bg-white'}`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Sun size={20} />
                <span className="font-medium">Light</span>
              </div>
              <div className="h-20 bg-[#f0f0f0] rounded border border-gray-200"></div>
            </button>

            <button 
              onClick={() => setSystemState((prev: any) => ({ ...prev, theme: 'dark' }))}
              className={`flex-1 p-4 rounded border-2 ${systemState.theme === 'dark' ? 'border-blue-500 bg-[#2b2b2b] text-white' : 'border-gray-600 bg-[#202020] text-gray-300 hover:bg-[#2b2b2b]'}`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Moon size={20} />
                <span className="font-medium">Dark</span>
              </div>
              <div className="h-20 bg-[#1e1e1e] rounded border border-gray-700"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
