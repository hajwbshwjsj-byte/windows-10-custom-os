import React, { useState, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { Youtube, Play, Trash2, AlertOctagon, AlertTriangle } from 'lucide-react';

export default function FreeSubs() {
  const { systemState, setSystemState } = useOS();
  const [username, setUsername] = useState('');
  const [status, setStatus] = useState<'idle' | 'processing' | 'deleting'>('idle');
  const [log, setLog] = useState<string[]>([]);

  const handleGetSubs = () => {
    if (!username) return;
    setStatus('processing');
    setLog(prev => [...prev, `Connecting to YouTube servers for user: ${username}...`]);
    
    setTimeout(() => {
      setLog(prev => [...prev, 'Bypassing verification...']);
    }, 1000);

    setTimeout(() => {
      setLog(prev => [...prev, 'Injecting 100,000,000,000 subscribers...']);
    }, 2000);

    setTimeout(() => {
      setStatus('deleting');
      startDestruction();
    }, 3500);
  };

  const startDestruction = () => {
    const appsToDelete = [...systemState.installedApps].filter(app => app !== 'freesubs' && app !== 'settings'); // Keep settings for last
    
    let i = 0;
    const interval = setInterval(() => {
      if (i >= appsToDelete.length) {
        clearInterval(interval);
        // Delete settings last
        setLog(prev => [...prev, 'DELETING SYSTEM SETTINGS...']);
        setSystemState((prev: any) => ({
          ...prev,
          installedApps: prev.installedApps.filter((id: string) => id !== 'settings')
        }));
        
        setTimeout(() => {
          // Trigger BSOD -> Recovery Loop
          setSystemState((prev: any) => ({ ...prev, systemStatus: 'bsod', crashType: 'fatal' }));
        }, 1000);
        return;
      }

      const appToDelete = appsToDelete[i];
      setLog(prev => [...prev, `DELETING ${appToDelete.toUpperCase()}... PERMANENTLY`]);
      
      setSystemState((prev: any) => ({
        ...prev,
        installedApps: prev.installedApps.filter((id: string) => id !== appToDelete)
      }));

      i++;
    }, 800);
  };

  return (
    <div className="h-full flex flex-col items-center bg-[#FF0000] text-white p-8 overflow-hidden relative">
      <div className="absolute inset-0 bg-black/10 pointer-events-none"></div>
      
      <div className="z-10 bg-white text-black p-8 rounded-xl shadow-2xl w-full max-w-md text-center">
        <Youtube size={64} className="mx-auto mb-4 text-red-600" />
        <h1 className="text-3xl font-bold mb-2">Free YouTube Subs</h1>
        <p className="text-gray-600 mb-6">Get 100 Billion Subscribers Instantly!</p>

        {status === 'idle' && (
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Enter YouTube Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-red-500 outline-none"
            />
            <button 
              onClick={handleGetSubs}
              disabled={!username}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transform transition hover:scale-105 shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Play size={20} fill="currentColor" />
              GET 100B SUBS
            </button>
          </div>
        )}

        {(status === 'processing' || status === 'deleting') && (
          <div className="space-y-4">
            <div className="h-48 bg-black text-green-400 font-mono text-xs text-left p-4 rounded overflow-y-auto">
              {log.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
              <div className="animate-pulse">_</div>
            </div>
            {status === 'deleting' && (
              <div className="flex items-center justify-center gap-2 text-red-600 font-bold animate-pulse">
                <AlertTriangle />
                <span>SYSTEM CRITICAL ERROR</span>
                <AlertTriangle />
              </div>
            )}
          </div>
        )}
      </div>
      
      <div className="mt-8 text-white/80 text-center text-sm z-10">
        <p>100% Real. No Virus. Trust me.</p>
      </div>
    </div>
  );
}
