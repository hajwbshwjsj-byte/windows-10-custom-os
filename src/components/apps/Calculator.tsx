import React, { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [isNewNumber, setIsNewNumber] = useState(true);

  const handleNumber = (num: string) => {
    if (isNewNumber) {
      setDisplay(num);
      setIsNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOperator = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setIsNewNumber(true);
  };

  const calculate = () => {
    try {
      // eslint-disable-next-line no-eval
      const result = eval(equation + display);
      setDisplay(String(result));
      setEquation('');
      setIsNewNumber(true);
    } catch (e) {
      setDisplay('Error');
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
    setIsNewNumber(true);
  };

  const buttons = [
    ['CE', 'C', 'DEL', '/'],
    ['7', '8', '9', '*'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['+/-', '0', '.', '=']
  ];

  return (
    <div className="h-full flex flex-col bg-[#f3f3f3] dark:bg-[#202020]">
      <div className="h-24 p-4 flex flex-col items-end justify-end select-none">
        <div className="text-sm text-gray-500 dark:text-gray-400 h-6">{equation}</div>
        <div className="text-4xl font-semibold text-black dark:text-white">{display}</div>
      </div>
      
      <div className="flex-1 grid grid-cols-4 gap-[1px] bg-gray-200 dark:bg-gray-800 p-[1px]">
        {buttons.flat().map((btn) => (
          <button
            key={btn}
            onClick={() => {
              if (btn === 'C' || btn === 'CE') clear();
              else if (btn === 'DEL') setDisplay(display.slice(0, -1) || '0');
              else if (btn === '=') calculate();
              else if (['+', '-', '*', '/'].includes(btn)) handleOperator(btn);
              else if (btn === '+/-') setDisplay(String(Number(display) * -1));
              else handleNumber(btn);
            }}
            className={`
              flex items-center justify-center text-lg font-medium transition-colors
              ${['/', '*', '-', '+', '='].includes(btn) 
                ? 'bg-[#f3f3f3] dark:bg-[#323232] hover:bg-blue-200 dark:hover:bg-blue-600/50 text-black dark:text-white' 
                : 'bg-[#f9f9f9] dark:bg-[#3b3b3b] hover:bg-gray-200 dark:hover:bg-[#454545] text-black dark:text-white'}
              ${btn === '=' ? '!bg-blue-500 !text-white hover:!bg-blue-600' : ''}
            `}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}
