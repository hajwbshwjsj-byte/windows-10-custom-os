import React, { useState, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { Download, AlertTriangle, Zap } from 'lucide-react';

export default function FreeRam() {
  const { setSystemState } = useOS();
  const [status, setStatus] = useState<'idle' | 'downloading' | 'optimizing'>('idle');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (status === 'downloading') {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setStatus('optimizing');
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(interval);
    }

    if (status === 'optimizing') {
      const timeout = setTimeout(() => {
        // Trigger Malware Payload
        setSystemState((prev: any) => ({ ...prev, systemStatus: 'bsod' }));
      }, 1500);
      return () => clearTimeout(timeout);
    }
  }, [status, setSystemState]);

  return (
    <div className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-purple-600 to-blue-600 text-white p-8">
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl shadow-2xl w-full max-w-md text-center border border-white/20">
        <Zap size={64} className="mx-auto mb-6 text-yellow-300" />
        <h1 className="text-3xl font-bold mb-2">Download More RAM</h1>
        <p className="text-blue-100 mb-8">Instantly double your system memory for free!</p>

        {status === 'idle' && (
          <button 
            onClick={() => setStatus('downloading')}
            className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 px-8 rounded-full transform transition hover:scale-105 shadow-lg flex items-center gap-2 mx-auto"
          >
            <Download size={20} />
            Download 16GB RAM
          </button>
        )}

        {status === 'downloading' && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm font-medium">
              <span>Downloading RAM...</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-black/20 rounded-full h-4 overflow-hidden">
              <div 
                className="bg-yellow-400 h-full transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        {status === 'optimizing' && (
          <div className="flex flex-col items-center animate-pulse">
            <AlertTriangle size={48} className="text-red-400 mb-2" />
            <span className="text-xl font-bold">Optimizing System Kernel...</span>
            <span className="text-sm text-red-200">DO NOT TURN OFF YOUR PC</span>
          </div>
        )}
      </div>
      
      <p className="mt-8 text-xs text-white/40">
        *Terms and conditions apply. Not responsible for system instability.
      </p>
    </div>
  );
}
