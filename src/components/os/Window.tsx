import React, { useRef, useEffect } from 'react';
import { motion, useDragControls, useMotionValue } from 'motion/react';
import { X, Minus, Square, Copy } from 'lucide-react';
import { useOS } from '../../context/OSContext';
import { WindowState } from '../../types';
import { APPS } from '../../utils/apps';

interface WindowProps {
  windowState: WindowState;
}

export default function Window({ windowState }: WindowProps) {
  const { closeWindow, minimizeWindow, maximizeWindow, restoreWindow, focusWindow, updateWindowPosition } = useOS();
  const { id, appId, title, isMinimized, isMaximized, zIndex, position, size } = windowState;
  const app = APPS[appId];
  const AppComponent = app.component;
  
  const dragControls = useDragControls();

  if (isMinimized) return null;

  return (
    <motion.div
      drag={!isMaximized}
      dragControls={dragControls}
      dragMomentum={false}
      dragListener={false}
      initial={{ scale: 0.95, opacity: 0, x: position.x, y: position.y }}
      animate={{ 
        scale: 1, 
        opacity: 1,
        x: isMaximized ? 0 : position.x,
        y: isMaximized ? 0 : position.y,
        width: isMaximized ? '100%' : size.width,
        height: isMaximized ? '100%' : size.height,
      }}
      transition={{ duration: 0.15 }}
      style={{ 
        position: 'absolute',
        zIndex,
        top: 0,
        left: 0,
      }}
      onDragEnd={(e, info) => {
        if (!isMaximized) {
          updateWindowPosition(id, position.x + info.offset.x, position.y + info.offset.y);
        }
      }}
      className={`flex flex-col bg-[#f0f0f0] dark:bg-[#1e1e1e] shadow-2xl rounded-lg overflow-hidden border border-gray-400/30 ${isMaximized ? 'rounded-none !w-full !h-[calc(100%-48px)]' : ''}`}
      onMouseDown={() => focusWindow(id)}
    >
      {/* Title Bar */}
      <div 
        className="h-8 bg-white dark:bg-[#2d2d2d] flex items-center justify-between select-none"
        onPointerDown={(e) => {
          if (!isMaximized) dragControls.start(e);
        }}
        onDoubleClick={() => isMaximized ? restoreWindow(id) : maximizeWindow(id)}
      >
        <div className="flex items-center px-3 gap-2 flex-1 h-full drag-handle cursor-default">
          <span className="text-xs font-medium text-gray-700 dark:text-gray-200">{title}</span>
        </div>
        
        <div className="flex h-full" onPointerDown={(e) => e.stopPropagation()}>
          <button 
            onClick={(e) => { e.stopPropagation(); minimizeWindow(id); }}
            className="w-12 h-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
          >
            <Minus size={14} className="text-gray-600 dark:text-gray-300" />
          </button>
          
          <button 
            onClick={(e) => { e.stopPropagation(); isMaximized ? restoreWindow(id) : maximizeWindow(id); }}
            className="w-12 h-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
          >
            {isMaximized ? (
              <Copy size={12} className="text-gray-600 dark:text-gray-300 transform rotate-180" />
            ) : (
              <Square size={12} className="text-gray-600 dark:text-gray-300" />
            )}
          </button>
          
          <button 
            onClick={(e) => { e.stopPropagation(); closeWindow(id); }}
            className="w-12 h-full flex items-center justify-center hover:bg-[#e81123] hover:text-white transition-colors group"
          >
            <X size={14} className="text-gray-600 dark:text-gray-300 group-hover:text-white" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 relative overflow-hidden bg-white dark:bg-[#1e1e1e] flex flex-col">
        {/* Pass windowId and props to app component */}
        <AppComponent windowId={id} {...(windowState.props || {})} />
      </div>
      
      {/* Resize handles would go here for a full implementation */}
    </motion.div>
  );
}
