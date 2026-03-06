import React from 'react';
import { AppDefinition } from '../types';
import { Monitor, Calculator as CalcIcon, ShoppingBag, Terminal, FileText, Globe, Settings as SettingsIcon, Code, Activity, Music, Video, MessageCircle, Slack, Figma } from 'lucide-react';
import Browser from '../components/apps/Browser';
import Calculator from '../components/apps/Calculator';
import Notepad from '../components/apps/Notepad';
import TaskManager from '../components/apps/TaskManager';
import Store from '../components/apps/Store';
import Settings from '../components/apps/Settings';
import Security from '../components/apps/Security';
import FreeRam from '../components/apps/FreeRam';
import FreeSubs from '../components/apps/FreeSubs';
import ChatPPT from '../components/apps/ChatPPT';

// Placeholder components
const PlaceholderApp = ({ title }: { title: string }) => (
  <div className="h-full w-full flex items-center justify-center bg-white dark:bg-[#1e1e1e] text-black dark:text-white">
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p>This app is under construction.</p>
    </div>
  </div>
);

export const APPS: Record<string, AppDefinition> = {
  'browser': {
    id: 'browser',
    title: 'Edge Browser',
    icon: 'Globe',
    component: Browser,
    defaultWidth: 1024,
    defaultHeight: 768,
  },
  'notepad': {
    id: 'notepad',
    title: 'Notepad',
    icon: 'FileText',
    component: Notepad,
    defaultWidth: 600,
    defaultHeight: 400,
  },
  'calculator': {
    id: 'calculator',
    title: 'Calculator',
    icon: 'Calculator',
    component: Calculator,
    defaultWidth: 320,
    defaultHeight: 480,
    canResize: false,
  },
  'store': {
    id: 'store',
    title: 'Microsoft Store',
    icon: 'ShoppingBag',
    component: Store,
    defaultWidth: 1000,
    defaultHeight: 700,
  },
  'taskmanager': {
    id: 'taskmanager',
    title: 'Task Manager',
    icon: 'Activity',
    component: TaskManager,
    defaultWidth: 600,
    defaultHeight: 500,
  },
  'terminal': {
    id: 'terminal',
    title: 'Command Prompt',
    icon: 'Terminal',
    component: () => <div className="bg-black text-white h-full p-2 font-mono text-sm">Microsoft Windows [Version 10.0.19045.3693]<br/>(c) Microsoft Corporation. All rights reserved.<br/><br/>C:\Users\User&gt;<span className="animate-pulse">_</span></div>,
    defaultWidth: 800,
    defaultHeight: 500,
  },
  'vscode': {
    id: 'vscode',
    title: 'VS Code',
    icon: 'Code',
    component: () => <iframe src="https://github1s.com/microsoft/vscode" className="w-full h-full border-none" title="VS Code" />,
    defaultWidth: 1000,
    defaultHeight: 700,
  },
  'settings': {
    id: 'settings',
    title: 'Settings',
    icon: 'Settings',
    component: Settings,
    defaultWidth: 800,
    defaultHeight: 600,
  },
  'security': {
    id: 'security',
    title: 'Windows Security',
    icon: 'Shield',
    component: Security,
    defaultWidth: 900,
    defaultHeight: 650,
  },
  'freeram': {
    id: 'freeram',
    title: 'Free RAM',
    icon: 'Zap',
    component: FreeRam,
    defaultWidth: 500,
    defaultHeight: 400,
    canResize: false,
  },
  'freesubs': {
    id: 'freesubs',
    title: 'Free Subs Youtube',
    icon: 'Youtube',
    component: FreeSubs,
    defaultWidth: 500,
    defaultHeight: 500,
    canResize: false,
  },
  'chatppt': {
    id: 'chatppt',
    title: 'ChatPPT',
    icon: 'MessageSquare',
    component: ChatPPT,
    defaultWidth: 400,
    defaultHeight: 600,
  },
  // Store Apps
  'spotify': { id: 'spotify', title: 'Spotify', icon: 'Music', component: () => <PlaceholderApp title="Spotify" />, defaultWidth: 800, defaultHeight: 600 },
  'netflix': { id: 'netflix', title: 'Netflix', icon: 'Video', component: () => <PlaceholderApp title="Netflix" />, defaultWidth: 800, defaultHeight: 600 },
  'discord': { id: 'discord', title: 'Discord', icon: 'MessageCircle', component: () => <PlaceholderApp title="Discord" />, defaultWidth: 800, defaultHeight: 600 },
  'slack': { id: 'slack', title: 'Slack', icon: 'Slack', component: () => <PlaceholderApp title="Slack" />, defaultWidth: 800, defaultHeight: 600 },
  'figma': { id: 'figma', title: 'Figma', icon: 'Figma', component: () => <PlaceholderApp title="Figma" />, defaultWidth: 800, defaultHeight: 600 },
};

export const APP_LIST = Object.values(APPS);
