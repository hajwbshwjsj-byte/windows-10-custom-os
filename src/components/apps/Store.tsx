import React from 'react';
import { useOS } from '../../context/OSContext';
import { Download, Check } from 'lucide-react';

const AVAILABLE_APPS = [
  { id: 'spotify', title: 'Spotify', category: 'Music', description: 'Listen to your favorite music.' },
  { id: 'netflix', title: 'Netflix', category: 'Entertainment', description: 'Watch TV shows and movies.' },
  { id: 'discord', title: 'Discord', category: 'Social', description: 'Talk, chat, and hang out.' },
  { id: 'slack', title: 'Slack', category: 'Business', description: 'Team communication and collaboration.' },
  { id: 'figma', title: 'Figma', category: 'Design', description: 'Collaborative interface design tool.' },
];

export default function Store() {
  const { installApp, systemState } = useOS();

  return (
    <div className="h-full flex flex-col bg-[#f3f3f3] dark:bg-[#202020] text-black dark:text-white overflow-hidden">
      {/* Header */}
      <div className="h-16 px-8 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-xl font-semibold">Microsoft Store</h1>
        <div className="flex gap-4 text-sm">
          <span className="cursor-pointer hover:underline">Home</span>
          <span className="cursor-pointer hover:underline">Apps</span>
          <span className="cursor-pointer hover:underline">Gaming</span>
          <span className="cursor-pointer hover:underline">Movies & TV</span>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="h-64 bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white flex flex-col justify-center">
        <h2 className="text-3xl font-bold mb-2">Essential Apps</h2>
        <p className="text-lg opacity-90 mb-6">Get the most out of your Windows experience.</p>
        <button className="bg-white text-black px-6 py-2 rounded-sm w-max font-medium hover:bg-gray-100 transition-colors">
          Browse Collection
        </button>
      </div>

      {/* App Grid */}
      <div className="flex-1 overflow-y-auto p-8">
        <h3 className="text-lg font-semibold mb-4">Top Free Apps</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {AVAILABLE_APPS.map(app => {
            const isInstalled = systemState.installedApps.includes(app.id);
            
            return (
              <div key={app.id} className="bg-white dark:bg-[#2d2d2d] p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg shadow-sm"></div>
                <div>
                  <h4 className="font-semibold">{app.title}</h4>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{app.category}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 flex-1">{app.description}</p>
                
                <button 
                  onClick={() => installApp(app.id)}
                  disabled={isInstalled}
                  className={`
                    flex items-center justify-center gap-2 py-2 rounded-sm text-sm font-medium transition-colors
                    ${isInstalled 
                      ? 'bg-gray-200 dark:bg-white/10 text-gray-500 cursor-default' 
                      : 'bg-[#0078D7] text-white hover:bg-[#0063b1]'}
                  `}
                >
                  {isInstalled ? (
                    <>
                      <Check size={16} />
                      Installed
                    </>
                  ) : (
                    <>
                      <Download size={16} />
                      Get
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
