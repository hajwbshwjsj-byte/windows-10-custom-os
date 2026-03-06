import React, { useRef } from 'react';
import { useOS } from '../../context/OSContext';
import Taskbar from './Taskbar';
import Window from './Window';
import StartMenu from './StartMenu';
import BSOD from './BSOD';
import BootError from './BootError';
import SystemFailure from './SystemFailure';
import { APPS } from '../../utils/apps';
import * as Icons from 'lucide-react';

export default function Desktop() {
  const { windows, systemState, openApp } = useOS();
  const desktopRef = useRef<HTMLDivElement>(null);

  // Handle System Crash States
  if (systemState.systemStatus === 'bsod') return <BSOD />;
  if (systemState.systemStatus === 'boot_error' || systemState.systemStatus === 'installing') return <BootError />;
  if (systemState.systemStatus === 'recovery_loop' || systemState.systemStatus === 'dead') return <SystemFailure />;

  // Desktop icons (subset of installed)
  const desktopApps = ['browser', 'store', 'notepad', 'calculator', 'terminal', 'freeram', 'freesubs'];

  return (
    <div 
      ref={desktopRef}
      className="h-screen w-screen overflow-hidden relative select-none"
      style={{
        backgroundImage: systemState.wallpaper,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Desktop Icons Grid */}
      <div className="absolute top-0 left-0 p-2 grid grid-flow-col grid-rows-[repeat(auto-fill,100px)] gap-2 h-[calc(100vh-48px)] w-full content-start justify-start z-0">
        {desktopApps.map(appId => {
          const app = APPS[appId];
          if (!app) return null;
          const IconComponent = (Icons as any)[app.icon] || Icons.Box;

          return (
            <button
              key={appId}
              onDoubleClick={() => openApp(appId)}
              className="w-[84px] h-[90px] flex flex-col items-center justify-center gap-1 hover:bg-white/10 border border-transparent hover:border-white/20 rounded-sm group text-shadow"
            >
              <div className="w-10 h-10 flex items-center justify-center">
                 <IconComponent size={32} className="text-blue-400 drop-shadow-lg" />
              </div>
              <span className="text-xs text-white text-center line-clamp-2 drop-shadow-md group-hover:line-clamp-none">
                {app.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Windows Layer */}
      {windows.map(window => (
        <Window key={window.id} windowState={window} />
      ))}

      {/* Overlays */}
      <StartMenu />

      {/* Taskbar */}
      <Taskbar />
    </div>
  );
}
