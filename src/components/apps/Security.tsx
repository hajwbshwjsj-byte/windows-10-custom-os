import React, { useState, useEffect } from 'react';
import { Shield, CheckCircle, AlertTriangle, RefreshCw, Activity, Lock, Eye } from 'lucide-react';
import { useOS } from '../../context/OSContext';

export default function Security() {
  const { systemState } = useOS();
  const [scanning, setScanning] = useState(false);
  const [lastScan, setLastScan] = useState<Date>(new Date());
  const [threatsBlocked, setThreatsBlocked] = useState(0);
  const [status, setStatus] = useState<'secure' | 'scanning' | 'threat_found'>('secure');

  const startScan = () => {
    setScanning(true);
    setStatus('scanning');
    setTimeout(() => {
      setScanning(false);
      setLastScan(new Date());
      setStatus('secure');
      setThreatsBlocked(prev => prev + Math.floor(Math.random() * 2));
    }, 3000);
  };

  return (
    <div className="h-full flex bg-[#f0f0f0] dark:bg-[#202020] text-black dark:text-white">
      {/* Sidebar */}
      <div className="w-64 bg-[#e6e6e6] dark:bg-[#2b2b2b] p-4 flex flex-col gap-1">
        <div className="flex items-center gap-3 p-2 bg-white/50 dark:bg-white/10 rounded-sm cursor-pointer">
          <Shield size={18} />
          <span>Virus & threat protection</span>
        </div>
        <div className="flex items-center gap-3 p-2 hover:bg-white/50 dark:hover:bg-white/10 rounded-sm cursor-pointer">
          <Activity size={18} />
          <span>Performance & health</span>
        </div>
        <div className="flex items-center gap-3 p-2 hover:bg-white/50 dark:hover:bg-white/10 rounded-sm cursor-pointer">
          <Lock size={18} />
          <span>Firewall & network protection</span>
        </div>
        <div className="flex items-center gap-3 p-2 hover:bg-white/50 dark:hover:bg-white/10 rounded-sm cursor-pointer">
          <Eye size={18} />
          <span>App & browser control</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-2xl font-light mb-6">Virus & threat protection</h1>
        
        <div className="bg-white dark:bg-[#2d2d2d] p-6 rounded-lg shadow-sm mb-6">
          <div className="flex items-center gap-4 mb-4">
            {status === 'scanning' ? (
              <RefreshCw size={48} className="text-blue-500 animate-spin" />
            ) : status === 'secure' ? (
              <CheckCircle size={48} className="text-green-500" />
            ) : (
              <AlertTriangle size={48} className="text-red-500" />
            )}
            <div>
              <h2 className="text-lg font-semibold">
                {status === 'scanning' ? 'Scanning...' : 'Current threats'}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {status === 'scanning' ? 'Estimated time remaining: 10 seconds' : 'No current threats.'}
              </p>
            </div>
          </div>

          <div className="text-sm text-gray-600 dark:text-gray-300 space-y-2 mb-6">
            <p>Last scan: {lastScan.toLocaleTimeString()} (Quick scan)</p>
            <p>Threats found: 0</p>
            <p>Files scanned: {scanning ? Math.floor(Math.random() * 10000) : 12450}</p>
          </div>

          <button 
            onClick={startScan}
            disabled={scanning}
            className="bg-[#0078D7] text-white px-6 py-2 rounded-sm hover:bg-[#0063b1] disabled:opacity-50"
          >
            {scanning ? 'Scanning...' : 'Quick scan'}
          </button>
        </div>

        <div className="bg-white dark:bg-[#2d2d2d] p-6 rounded-lg shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Virus & threat protection settings</h2>
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-medium">Real-time protection</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Locates and stops malware from installing or running on your device.</p>
              </div>
              <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 checked:border-[#0078D7]" checked readOnly/>
                <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-[#0078D7] cursor-pointer"></label>
              </div>
            </div>

            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-medium">Cloud-delivered protection</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Provides increased and faster protection with access to the latest protection data in the cloud.</p>
              </div>
              <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 checked:border-[#0078D7]" checked readOnly/>
                <label className="toggle-label block overflow-hidden h-6 rounded-full bg-[#0078D7] cursor-pointer"></label>
              </div>
            </div>

            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-medium">Ransomware protection</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Protects files, folders, and memory areas on your device from unauthorized changes by unfriendly applications.</p>
              </div>
              <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 checked:border-[#0078D7]" checked readOnly/>
                <label className="toggle-label block overflow-hidden h-6 rounded-full bg-[#0078D7] cursor-pointer"></label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
