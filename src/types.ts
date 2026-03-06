export interface AppDefinition {
  id: string;
  title: string;
  icon: string; // Lucide icon name or image URL
  component: React.ComponentType<any>;
  defaultWidth?: number;
  defaultHeight?: number;
  canResize?: boolean;
}

export interface WindowState {
  id: string;
  appId: string;
  title: string;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  props?: Record<string, any>;
}

export interface SystemState {
  wallpaper: string;
  theme: 'light' | 'dark';
  volume: number;
  brightness: number;
  isStartMenuOpen: boolean;
  isCalendarOpen: boolean;
  isActionCenterOpen: boolean;
  installedApps: string[]; // List of app IDs
  systemStatus: 'running' | 'bsod' | 'boot_error' | 'installing' | 'recovery_loop' | 'dead';
}
