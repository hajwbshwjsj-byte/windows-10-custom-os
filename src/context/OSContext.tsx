import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { WindowState, AppDefinition, SystemState } from '../types';
import { APPS } from '../utils/apps';

interface OSContextType {
  windows: WindowState[];
  systemState: SystemState;
  setSystemState: React.Dispatch<React.SetStateAction<SystemState>>;
  activeWindowId: string | null;
  openApp: (appId: string, props?: any) => void;
  launchUrl: (url: string) => void;
  closeWindow: (windowId: string) => void;
  minimizeWindow: (windowId: string) => void;
  maximizeWindow: (windowId: string) => void;
  restoreWindow: (windowId: string) => void;
  focusWindow: (windowId: string) => void;
  toggleStartMenu: () => void;
  toggleCalendar: () => void;
  toggleActionCenter: () => void;
  installApp: (appId: string) => void;
  uninstallApp: (appId: string) => void;
  updateWindowPosition: (id: string, x: number, y: number) => void;
  updateWindowSize: (id: string, width: number, height: number) => void;
}

const OSContext = createContext<OSContextType | undefined>(undefined);

export function OSProvider({ children }: { children: ReactNode }) {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [zIndexCounter, setZIndexCounter] = useState(10);
  
  const [systemState, setSystemState] = useState<SystemState>({
    wallpaper: 'url("https://4kwallpapers.com/images/wallpapers/windows-10-hero-blue-background-microsoft-official-3840x2160-184.jpg")', // Windows 10 Hero
    theme: 'dark',
    volume: 50,
    brightness: 100,
    isStartMenuOpen: false,
    isCalendarOpen: false,
    isActionCenterOpen: false,
    installedApps: ['browser', 'notepad', 'calculator', 'store', 'vscode', 'terminal', 'settings', 'security', 'freeram', 'freesubs', 'chatppt'],
    systemStatus: 'running',
  });

  const focusWindow = useCallback((windowId: string) => {
    setActiveWindowId(windowId);
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { ...w, zIndex: zIndexCounter + 1, isMinimized: false } : w
    ));
    setZIndexCounter(prev => prev + 1);
    
    // Close start menu when focusing a window
    setSystemState(prev => ({ ...prev, isStartMenuOpen: false, isCalendarOpen: false, isActionCenterOpen: false }));
  }, [zIndexCounter]);

  const openApp = useCallback((appId: string, props?: any) => {
    const app = APPS[appId];
    if (!app) return;

    // Calculate constrained size
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight - 48; // Subtract taskbar height
    
    let width = app.defaultWidth || 800;
    let height = app.defaultHeight || 600;

    if (width > screenWidth) width = screenWidth;
    if (height > screenHeight) height = screenHeight;

    // Check if app allows multiple instances or just one (simplified: multiple for now)
    const newWindow: WindowState = {
      id: `${appId}-${Date.now()}`,
      appId,
      title: app.title,
      isMinimized: false,
      isMaximized: false,
      zIndex: zIndexCounter + 1,
      position: { 
        x: Math.max(0, (screenWidth - width) / 2 + (windows.length * 20)), 
        y: Math.max(0, (screenHeight - height) / 2 + (windows.length * 20)) 
      },
      size: { width, height },
      props,
    };

    setWindows(prev => [...prev, newWindow]);
    setActiveWindowId(newWindow.id);
    setZIndexCounter(prev => prev + 1);
    setSystemState(prev => ({ ...prev, isStartMenuOpen: false }));
  }, [windows.length, zIndexCounter]);

  const launchUrl = useCallback((url: string) => {
    openApp('browser', { initialUrl: url });
  }, [openApp]);

  const closeWindow = useCallback((windowId: string) => {
    setWindows(prev => prev.filter(w => w.id !== windowId));
    if (activeWindowId === windowId) {
      setActiveWindowId(null);
    }
  }, [activeWindowId]);

  const minimizeWindow = useCallback((windowId: string) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { ...w, isMinimized: true } : w
    ));
    setActiveWindowId(null);
  }, []);

  const maximizeWindow = useCallback((windowId: string) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { ...w, isMaximized: true } : w
    ));
    focusWindow(windowId);
  }, [focusWindow]);

  const restoreWindow = useCallback((windowId: string) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { ...w, isMaximized: false, isMinimized: false } : w
    ));
    focusWindow(windowId);
  }, [focusWindow]);

  const toggleStartMenu = useCallback(() => {
    setSystemState(prev => ({ 
      ...prev, 
      isStartMenuOpen: !prev.isStartMenuOpen,
      isCalendarOpen: false,
      isActionCenterOpen: false
    }));
  }, []);

  const toggleCalendar = useCallback(() => {
    setSystemState(prev => ({ 
      ...prev, 
      isCalendarOpen: !prev.isCalendarOpen,
      isStartMenuOpen: false,
      isActionCenterOpen: false
    }));
  }, []);

  const toggleActionCenter = useCallback(() => {
    setSystemState(prev => ({ 
      ...prev, 
      isActionCenterOpen: !prev.isActionCenterOpen,
      isStartMenuOpen: false,
      isCalendarOpen: false
    }));
  }, []);

  const installApp = useCallback((appId: string) => {
    setSystemState(prev => {
      if (prev.installedApps.includes(appId)) return prev;
      return { ...prev, installedApps: [...prev.installedApps, appId] };
    });
  }, []);

  const uninstallApp = useCallback((appId: string) => {
    setSystemState(prev => ({
      ...prev,
      installedApps: prev.installedApps.filter(id => id !== appId)
    }));
  }, []);

  const updateWindowPosition = useCallback((id: string, x: number, y: number) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, position: { x, y } } : w));
  }, []);

  const updateWindowSize = useCallback((id: string, width: number, height: number) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, size: { width, height } } : w));
  }, []);

  return (
    <OSContext.Provider value={{
      windows,
      systemState,
      setSystemState,
      activeWindowId,
      openApp,
      launchUrl,
      closeWindow,
      minimizeWindow,
      maximizeWindow,
      restoreWindow,
      focusWindow,
      toggleStartMenu,
      toggleCalendar,
      toggleActionCenter,
      installApp,
      uninstallApp,
      updateWindowPosition,
      updateWindowSize
    }}>
      {children}
    </OSContext.Provider>
  );
}

export function useOS() {
  const context = useContext(OSContext);
  if (context === undefined) {
    throw new Error('useOS must be used within an OSProvider');
  }
  return context;
}
