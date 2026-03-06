import React, { useState } from 'react';

export default function Notepad() {
  const [text, setText] = useState('');

  return (
    <div className="h-full flex flex-col bg-white dark:bg-[#1e1e1e]">
      <div className="h-6 flex items-center px-2 gap-4 text-xs bg-white dark:bg-[#1e1e1e] border-b border-gray-200 dark:border-gray-700 select-none">
        <span className="hover:bg-gray-100 dark:hover:bg-white/10 px-2 py-0.5 rounded cursor-pointer dark:text-white">File</span>
        <span className="hover:bg-gray-100 dark:hover:bg-white/10 px-2 py-0.5 rounded cursor-pointer dark:text-white">Edit</span>
        <span className="hover:bg-gray-100 dark:hover:bg-white/10 px-2 py-0.5 rounded cursor-pointer dark:text-white">Format</span>
        <span className="hover:bg-gray-100 dark:hover:bg-white/10 px-2 py-0.5 rounded cursor-pointer dark:text-white">View</span>
        <span className="hover:bg-gray-100 dark:hover:bg-white/10 px-2 py-0.5 rounded cursor-pointer dark:text-white">Help</span>
      </div>
      <textarea
        className="flex-1 w-full h-full resize-none outline-none p-2 font-mono text-sm bg-white dark:bg-[#1e1e1e] text-black dark:text-white"
        value={text}
        onChange={(e) => setText(e.target.value)}
        spellCheck={false}
      />
      <div className="h-6 bg-[#f0f0f0] dark:bg-[#333333] border-t border-gray-200 dark:border-gray-600 flex items-center justify-end px-4 text-xs text-gray-600 dark:text-gray-300 gap-4 select-none">
        <span>Ln {text.split('\n').length}, Col {text.length}</span>
        <span>100%</span>
        <span>Windows (CRLF)</span>
        <span>UTF-8</span>
      </div>
    </div>
  );
}
