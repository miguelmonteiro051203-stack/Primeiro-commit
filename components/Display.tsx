import React, { useEffect, useRef } from 'react';

interface DisplayProps {
  input: string;
  result: string;
  isAIProcessing?: boolean;
}

const Display: React.FC<DisplayProps> = ({ input, result, isAIProcessing }) => {
  const inputRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to end of input
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.scrollLeft = inputRef.current.scrollWidth;
    }
  }, [input]);

  return (
    <div className="w-full h-40 bg-gray-950 p-6 flex flex-col justify-end items-end break-all rounded-t-3xl border-b border-gray-800 relative overflow-hidden">
      
      {/* Processing Indicator */}
      {isAIProcessing && (
        <div className="absolute top-4 left-4 flex items-center gap-2 text-cyan-400 animate-pulse">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          <span className="text-xs font-mono uppercase tracking-widest">Gemini Thinking</span>
        </div>
      )}

      {/* Primary Input (Expression) */}
      <div 
        ref={inputRef}
        className={`w-full text-right overflow-x-auto whitespace-nowrap scrollbar-hide font-light transition-all duration-200 ${result ? 'text-gray-400 text-xl mb-1' : 'text-white text-5xl'}`}
      >
        {input || '0'}
      </div>

      {/* Result Display */}
      <div className={`text-right font-medium text-white transition-all duration-200 ${result ? 'text-5xl translate-y-0 opacity-100' : 'text-xl translate-y-4 opacity-0 h-0'}`}>
        {result}
      </div>
    </div>
  );
};

export default Display;