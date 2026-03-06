import React, { useState } from 'react';
import { useOS } from '../../context/OSContext';

export default function BootError() {
  const { setSystemState } = useOS();
  const [showInstaller, setShowInstaller] = useState(false);

  if (showInstaller) {
    return <Installer />;
  }

  return (
    <div className="h-screen w-screen bg-black text-gray-300 font-mono p-8 z-[99999] fixed top-0 left-0">
      <p>Intel UNDI, PXE-2.0 (build 083)</p>
      <p>Copyright (C) 1997-2000 Intel Corporation</p>
      <br />
      <p>For Realtek RTL8111/8168/8411 PCI Express Gigabit Ethernet Controller v2.41 (080516)</p>
      <p>PXE-E61: Media test failure, check cable</p>
      <p>PXE-M0F: Exiting PXE ROM.</p>
      <br />
      <p>Boot Device Not Found</p>
      <p>Please install an operating system on your hard disk.</p>
      <p>Hard Disk - (3F0)</p>
      <br />
      <div className="mt-8">
        <button 
          onClick={() => setShowInstaller(true)}
          className="border border-gray-500 px-4 py-2 hover:bg-gray-800 text-sm"
        >
          [ Insert Recovery Media ]
        </button>
      </div>
    </div>
  );
}

function Installer() {
  const { setSystemState } = useOS();
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('Copying Windows files');

  React.useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setSystemState((prev: any) => ({ 
              ...prev, 
              systemStatus: 'running',
              installedApps: ['browser', 'notepad', 'calculator', 'store', 'vscode', 'terminal', 'settings', 'security', 'freeram'] // Reset apps
            }));
          }, 1000);
          return 100;
        }
        
        // Update stage based on progress
        if (prev > 20) setStage('Getting files ready for installation');
        if (prev > 60) setStage('Installing features');
        if (prev > 80) setStage('Installing updates');
        if (prev > 95) setStage('Finishing up');

        return prev + 1;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [setSystemState]);

  return (
    <div className="h-screen w-screen bg-[#0078D7] flex items-center justify-center z-[99999] fixed top-0 left-0">
      <div className="bg-white p-8 shadow-2xl w-[500px] h-[400px] flex flex-col">
        <h1 className="text-2xl mb-8 text-[#0078D7]">Installing Windows</h1>
        
        <div className="space-y-4 mb-8 flex-1">
          <div className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded-full ${progress > 0 ? 'bg-green-500' : 'border border-gray-300'}`}></div>
            <span className={progress > 0 ? 'font-bold' : 'text-gray-500'}>Copying Windows files ({Math.min(100, progress * 5)}%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded-full ${progress > 20 ? 'bg-green-500' : 'border border-gray-300'}`}></div>
            <span className={progress > 20 ? 'font-bold' : 'text-gray-500'}>Getting files ready ({Math.max(0, Math.min(100, (progress - 20) * 2.5)).toFixed(0)}%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded-full ${progress > 60 ? 'bg-green-500' : 'border border-gray-300'}`}></div>
            <span className={progress > 60 ? 'font-bold' : 'text-gray-500'}>Installing features</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded-full ${progress > 80 ? 'bg-green-500' : 'border border-gray-300'}`}></div>
            <span className={progress > 80 ? 'font-bold' : 'text-gray-500'}>Installing updates</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded-full ${progress > 95 ? 'bg-green-500' : 'border border-gray-300'}`}></div>
            <span className={progress > 95 ? 'font-bold' : 'text-gray-500'}>Finishing up</span>
          </div>
        </div>

        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
          <div className="bg-green-500 h-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    </div>
  );
}
