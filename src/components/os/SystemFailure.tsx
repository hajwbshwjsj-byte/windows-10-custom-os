import React, { useState, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { Loader2 } from 'lucide-react';

export default function SystemFailure() {
  const { systemState, setSystemState } = useOS();
  const [stage, setStage] = useState<'diagnosing' | 'attempting' | 'failed' | 'dead'>('diagnosing');
  const [attemptCount, setAttemptCount] = useState(0);

  useEffect(() => {
    if (stage === 'diagnosing') {
      const timer = setTimeout(() => {
        setStage('attempting');
      }, 3000);
      return () => clearTimeout(timer);
    }

    if (stage === 'attempting') {
      const timer = setTimeout(() => {
        if (attemptCount < 2) {
          setStage('failed');
        } else {
          setStage('dead');
        }
      }, 4000);
      return () => clearTimeout(timer);
    }

    if (stage === 'failed') {
      const timer = setTimeout(() => {
        setAttemptCount(prev => prev + 1);
        setStage('diagnosing');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [stage, attemptCount]);

  const handleBuyNewPC = () => {
    // Reset everything
    setSystemState({
      wallpaper: 'url("https://4kwallpapers.com/images/wallpapers/windows-10-hero-blue-background-microsoft-official-3840x2160-184.jpg")',
      theme: 'dark',
      volume: 50,
      brightness: 100,
      isStartMenuOpen: false,
      isCalendarOpen: false,
      isActionCenterOpen: false,
      installedApps: ['browser', 'notepad', 'calculator', 'store', 'vscode', 'terminal', 'settings', 'security', 'freeram', 'freesubs'],
      systemStatus: 'running',
    });
  };

  if (stage === 'dead') {
    return (
      <div className="h-screen w-screen bg-black text-gray-400 font-mono p-8 z-[99999] fixed top-0 left-0 flex flex-col items-start">
        <p>Boot Device Not Found</p>
        <p>Please install an operating system on your hard disk.</p>
        <p>Hard Disk - (3F0)</p>
        <br />
        <p className="text-red-500">CRITICAL ERROR: System partition corrupted beyond repair.</p>
        <p className="text-red-500">Recovery partition not found.</p>
        <br />
        <p>System halted.</p>
        
        <div className="mt-16 border border-gray-700 p-4 w-full max-w-md mx-auto text-center">
          <p className="mb-4 text-white">Your PC is dead.</p>
          <button 
            onClick={handleBuyNewPC}
            className="bg-white text-black px-6 py-3 font-bold hover:bg-gray-200"
          >
            BUY NEW PC ($999)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-black text-white flex flex-col items-center justify-center z-[99999] fixed top-0 left-0">
      <div className="mb-8">
        <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" className="w-32 opacity-80" />
      </div>
      
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="animate-spin text-white" size={48} />
        <div className="text-lg font-light">
          {stage === 'diagnosing' && "Diagnosing your PC..."}
          {stage === 'attempting' && `Attempting repairs (Attempt ${attemptCount + 1} of 3)...`}
          {stage === 'failed' && "Repair failed."}
        </div>
      </div>
    </div>
  );
}
