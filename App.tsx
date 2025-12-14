import React, { useState, useEffect, useCallback } from 'react';
import { CalculatorMode, HistoryItem } from './types';
import Display from './components/Display';
import Button from './components/Button';
import HistorySidebar from './components/HistorySidebar';
import AIMode from './components/AIMode';
import { History, Menu, Calculator as CalcIcon, Sparkles } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid'; // Standard practice for IDs, but using simple random here to avoid deps if pkg not present. I'll use simple math.random

const App: React.FC = () => {
  const [input, setInput] = useState<string>('');
  const [result, setResult] = useState<string>('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [mode, setMode] = useState<CalculatorMode>(CalculatorMode.STANDARD);

  // Constants
  const OPS = ['/', '*', '-', '+', '%', '.'];

  // Handle Input logic
  const handleInput = (val: string) => {
    // Prevent multiple decimals in a number segment
    if (val === '.') {
      const parts = input.split(/[\+\-\*\/]/);
      const currentPart = parts[parts.length - 1];
      if (currentPart.includes('.')) return;
    }

    // Prevent consecutive operators
    if (OPS.includes(val)) {
      if (input === '' && val !== '-') return; // Only allow minus at start
      if (OPS.includes(input.slice(-1))) {
        // Replace last operator
        setInput(input.slice(0, -1) + val);
        return;
      }
    }

    setInput((prev) => prev + val);
  };

  const clear = () => {
    setInput('');
    setResult('');
  };

  const deleteLast = () => {
    if (input === '') return;
    setInput(input.slice(0, -1));
  };

  const calculate = useCallback(() => {
    if (!input || OPS.includes(input.slice(-1))) return;

    try {
      // Safe evaluation using Function constructor with strict regex validation
      // Allow numbers, operators, parens, decimal
      if (!/^[\d\.\+\-\*\/\(\)\%\s]+$/.test(input)) {
         throw new Error("Invalid Input");
      }

      // Handle percentage logic: 50 + 10% -> 55, 50 * 10% -> 5
      // This is a complex behavior in standard calculators.
      // For this simplified version, we treat % as /100 immediately in parsing or let JS handle it if we replaced it.
      // Simple approach: Replace % with /100
      const cleanExpression = input.replace(/%/g, '/100');
      
      // eslint-disable-next-line no-new-func
      const evalResult = new Function(`return ${cleanExpression}`)();
      
      if (!isFinite(evalResult) || isNaN(evalResult)) {
        setResult("Erro");
        return;
      }

      // Format result (max 8 decimals to avoid floating point weirdness)
      const formattedResult = String(Math.round(evalResult * 100000000) / 100000000);
      
      setResult(formattedResult);

      // Add to history
      const newItem: HistoryItem = {
        id: Math.random().toString(36).substr(2, 9),
        expression: input,
        result: formattedResult,
        timestamp: Date.now()
      };
      setHistory(prev => [newItem, ...prev].slice(0, 50)); // Keep last 50

    } catch (err) {
      setResult('Erro');
    }
  }, [input]);

  // Handle keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (mode !== CalculatorMode.STANDARD) return;

      const key = e.key;
      if (/\d/.test(key)) handleInput(key);
      if (['+', '-', '*', '/', '%', '.'].includes(key)) handleInput(key);
      if (key === 'Enter') calculate();
      if (key === 'Backspace') deleteLast();
      if (key === 'Escape') clear();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [input, calculate, mode]);

  const loadHistoryItem = (item: HistoryItem) => {
    setInput(item.result); // Or item.expression if preferred
    setResult('');
    setIsHistoryOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 md:p-8 font-sans selection:bg-cyan-500/30">
      
      <div className="w-full max-w-[400px] bg-gray-900 rounded-[2.5rem] shadow-2xl border border-gray-800 relative overflow-hidden flex flex-col h-[850px] max-h-[95vh]">
        
        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 h-16 flex items-center justify-between px-6 z-20 pointer-events-none">
          <div className="flex gap-2 pointer-events-auto">
            <button 
              onClick={() => setIsHistoryOpen(!isHistoryOpen)} 
              className="p-2 text-gray-400 hover:text-cyan-400 transition-colors rounded-full hover:bg-gray-800"
            >
              <History size={20} />
            </button>
          </div>
          <div className="flex gap-2 pointer-events-auto bg-gray-800/80 backdrop-blur rounded-full p-1 border border-white/5">
            <button 
              onClick={() => setMode(CalculatorMode.STANDARD)}
              className={`p-2 rounded-full transition-all duration-300 ${mode === CalculatorMode.STANDARD ? 'bg-gray-700 text-white shadow-md' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <CalcIcon size={18} />
            </button>
            <button 
              onClick={() => setMode(CalculatorMode.AI_SOLVER)}
              className={`p-2 rounded-full transition-all duration-300 ${mode === CalculatorMode.AI_SOLVER ? 'bg-purple-600 text-white shadow-md' : 'text-gray-500 hover:text-purple-400'}`}
            >
              <Sparkles size={18} />
            </button>
          </div>
        </div>

        {/* Views */}
        <div className="flex-1 h-full relative">
          
          {/* Standard Calculator Mode */}
          <div className={`absolute inset-0 flex flex-col transition-all duration-500 transform ${mode === CalculatorMode.STANDARD ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 pointer-events-none'}`}>
            
            <Display input={input} result={result} />
            
            <div className="flex-1 bg-gray-900 p-6 grid grid-cols-4 gap-4 content-end pb-8">
              <Button label="AC" onClick={clear} variant="action" />
              <Button label={<Menu size={20} />} onClick={() => deleteLast()} variant="action" />
              <Button label="%" onClick={() => handleInput('%')} variant="operator" />
              <Button label="÷" onClick={() => handleInput('/')} variant="operator" />

              <Button label="7" onClick={() => handleInput('7')} />
              <Button label="8" onClick={() => handleInput('8')} />
              <Button label="9" onClick={() => handleInput('9')} />
              <Button label="×" onClick={() => handleInput('*')} variant="operator" />

              <Button label="4" onClick={() => handleInput('4')} />
              <Button label="5" onClick={() => handleInput('5')} />
              <Button label="6" onClick={() => handleInput('6')} />
              <Button label="-" onClick={() => handleInput('-')} variant="operator" />

              <Button label="1" onClick={() => handleInput('1')} />
              <Button label="2" onClick={() => handleInput('2')} />
              <Button label="3" onClick={() => handleInput('3')} />
              <Button label="+" onClick={() => handleInput('+')} variant="operator" />

              <Button label="0" onClick={() => handleInput('0')} doubleWidth className="rounded-l-2xl rounded-r-none" />
              <Button label="." onClick={() => handleInput('.')} className="rounded-none" />
              <Button label="=" onClick={calculate} variant="accent" className="rounded-l-none rounded-r-2xl" />
            </div>

            {/* AI Call to Action within Standard Mode */}
            <div className="px-6 pb-6">
               <Button 
                label={
                  <div className="flex items-center gap-2">
                    <Sparkles size={18} />
                    <span className="text-sm font-semibold">Perguntar ao Gemini</span>
                  </div>
                } 
                onClick={() => setMode(CalculatorMode.AI_SOLVER)} 
                variant="ai"
                className="h-12"
              />
            </div>
          </div>

          {/* AI Mode */}
          <div className={`absolute inset-0 bg-gray-900 transition-all duration-500 transform ${mode === CalculatorMode.AI_SOLVER ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'}`}>
            <AIMode 
              onBack={() => setMode(CalculatorMode.STANDARD)} 
              onUseResult={(val) => {
                setInput(val);
                setMode(CalculatorMode.STANDARD);
              }}
            />
          </div>
        </div>

        {/* History Sidebar */}
        <HistorySidebar 
          isOpen={isHistoryOpen} 
          history={history}
          onSelect={loadHistoryItem}
          onClear={() => setHistory([])}
          onClose={() => setIsHistoryOpen(false)}
        />
        
      </div>
    </div>
  );
};

export default App;