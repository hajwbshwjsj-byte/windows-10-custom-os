import React, { useState, useEffect } from 'react';
import { Activity, Cpu, HardDrive, Wifi } from 'lucide-react';

export default function TaskManager() {
  const [stats, setStats] = useState({
    cpu: 12,
    memory: 45,
    disk: 2,
    network: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats({
        cpu: Math.floor(Math.random() * 30) + 5,
        memory: Math.floor(Math.random() * 10) + 40,
        disk: Math.floor(Math.random() * 5),
        network: Math.floor(Math.random() * 100)
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const processes = [
    { name: 'Google Chrome', cpu: stats.cpu - 2, memory: 450, disk: 0.1, net: 0 },
    { name: 'Visual Studio Code', cpu: 1.2, memory: 320, disk: 0, net: 0 },
    { name: 'Desktop Window Manager', cpu: 0.8, memory: 85, disk: 0, net: 0 },
    { name: 'System', cpu: 0.5, memory: 24, disk: stats.disk, net: stats.network },
    { name: 'Windows Explorer', cpu: 0.3, memory: 65, disk: 0, net: 0 },
    { name: 'Registry', cpu: 0, memory: 12, disk: 0, net: 0 },
    { name: 'Service Host: Local System', cpu: 0.1, memory: 18, disk: 0, net: 0 },
    { name: 'Antimalware Service Executable', cpu: 0.2, memory: 145, disk: 0.1, net: 0 },
  ];

  return (
    <div className="h-full flex flex-col bg-white dark:bg-[#202020] text-black dark:text-white text-xs">
      {/* Header */}
      <div className="h-8 flex items-center px-2 border-b border-gray-200 dark:border-gray-600 gap-4 select-none">
        <span className="font-medium border-b-2 border-blue-500 h-full flex items-center px-2">Processes</span>
        <span className="h-full flex items-center px-2 opacity-70">Performance</span>
        <span className="h-full flex items-center px-2 opacity-70">App history</span>
        <span className="h-full flex items-center px-2 opacity-70">Startup</span>
        <span className="h-full flex items-center px-2 opacity-70">Users</span>
        <span className="h-full flex items-center px-2 opacity-70">Details</span>
        <span className="h-full flex items-center px-2 opacity-70">Services</span>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-[3fr_1fr_1fr_1fr_1fr] bg-gray-100 dark:bg-[#2d2d2d] border-b border-gray-200 dark:border-gray-600 py-1 px-2 select-none">
        <div className="pl-2">Name</div>
        <div className="hover:bg-gray-200 dark:hover:bg-white/10 px-2 cursor-pointer">CPU</div>
        <div className="hover:bg-gray-200 dark:hover:bg-white/10 px-2 cursor-pointer">Memory</div>
        <div className="hover:bg-gray-200 dark:hover:bg-white/10 px-2 cursor-pointer">Disk</div>
        <div className="hover:bg-gray-200 dark:hover:bg-white/10 px-2 cursor-pointer">Network</div>
      </div>

      {/* Process List */}
      <div className="flex-1 overflow-y-auto">
        {processes.map((proc, i) => (
          <div key={i} className="grid grid-cols-[3fr_1fr_1fr_1fr_1fr] py-1 px-2 hover:bg-blue-100 dark:hover:bg-[#333333] cursor-default group">
            <div className="pl-2 flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
              {proc.name}
            </div>
            <div className={`${proc.cpu > 10 ? 'bg-[#ffcccc] dark:bg-[#5a2e2e]' : ''} px-2`}>{proc.cpu.toFixed(1)}%</div>
            <div className={`${proc.memory > 300 ? 'bg-[#fff4cc] dark:bg-[#5a4e2e]' : ''} px-2`}>{proc.memory} MB</div>
            <div className="px-2">{proc.disk.toFixed(1)} MB/s</div>
            <div className="px-2">{proc.net.toFixed(1)} Mbps</div>
          </div>
        ))}
      </div>

      {/* Footer Stats */}
      <div className="h-8 bg-[#f0f0f0] dark:bg-[#2d2d2d] border-t border-gray-200 dark:border-gray-600 flex items-center px-4 gap-6 select-none">
        <div className="flex items-center gap-2">
          <Cpu size={14} />
          <span>CPU: {stats.cpu}%</span>
        </div>
        <div className="flex items-center gap-2">
          <Activity size={14} />
          <span>Memory: {stats.memory}%</span>
        </div>
        <div className="flex items-center gap-2">
          <HardDrive size={14} />
          <span>Disk: {stats.disk}%</span>
        </div>
        <div className="flex items-center gap-2">
          <Wifi size={14} />
          <span>Network: {stats.network}%</span>
        </div>
      </div>
    </div>
  );
}
