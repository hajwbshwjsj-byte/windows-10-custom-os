import React, { useEffect } from 'react';
import { useOS } from '../../context/OSContext';

export default function BSOD() {
  const { systemState, setSystemState } = useOS() as any;

  useEffect(() => {
    const timer = setTimeout(() => {
      if (systemState.crashType === 'fatal') {
        setSystemState((prev: any) => ({ ...prev, systemStatus: 'recovery_loop' }));
      } else {
        setSystemState((prev: any) => ({ ...prev, systemStatus: 'boot_error' }));
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [setSystemState, systemState.crashType]);

  return (
    <div className="h-screen w-screen bg-[#0078D7] text-white p-32 font-sans cursor-none select-none z-[99999] fixed top-0 left-0">
      <div className="text-[100px] mb-8">:(</div>
      <h1 className="text-4xl mb-8">Your PC ran into a problem and needs to restart.</h1>
      <p className="text-xl mb-8">We're just collecting some error info, and then we'll restart for you.</p>
      
      <div className="flex items-center gap-4 mt-16">
        <div className="w-24 h-24 bg-white p-1">
          <div className="w-full h-full bg-[#0078D7] flex items-center justify-center">
            <span className="text-xs font-mono">QR CODE</span>
          </div>
        </div>
        <div className="text-sm space-y-1">
          <p>For more information about this issue and possible fixes, visit https://www.windows.com/stopcode</p>
          <p>If you call a support person, give them this info:</p>
          <p>Stop code: {systemState.crashType === 'fatal' ? 'CRITICAL_SYSTEM_CORRUPTION' : 'CRITICAL_PROCESS_DIED'}</p>
        </div>
      </div>
    </div>
  );
}
