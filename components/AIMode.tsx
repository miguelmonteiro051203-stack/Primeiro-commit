import React, { useState } from 'react';
import { solveMathWithGemini } from '../services/geminiService';
import { Sparkles, Send, ArrowLeft, BrainCircuit } from 'lucide-react';
import { AIResponse } from '../types';

interface AIModeProps {
  onBack: () => void;
  onUseResult: (result: string) => void;
}

const AIMode: React.FC<AIModeProps> = ({ onBack, onUseResult }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<AIResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    setResponse(null);
    
    try {
      const result = await solveMathWithGemini(prompt);
      setResponse(result);
    } catch (error) {
      // Error handled in service, default error obj returned
    } finally {
      setIsLoading(false);
    }
  };

  const handleUseResult = () => {
    if (response?.answer) {
      // Try to extract just the number if possible, otherwise use full string
      const match = response.answer.match(/-?[\d\.]+/);
      const val = match ? match[0] : response.answer;
      onUseResult(val);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-900 rounded-3xl overflow-hidden relative">
      {/* Header */}
      <div className="bg-gray-800/80 backdrop-blur-md p-4 flex items-center gap-3 border-b border-white/5 sticky top-0 z-10">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-gray-700 rounded-full transition-colors"
        >
          <ArrowLeft size={20} className="text-gray-300" />
        </button>
        <div className="flex items-center gap-2">
          <Sparkles className="text-purple-400" size={20} />
          <h2 className="font-semibold text-white">Assistente Gemini</h2>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
        
        {!response && !isLoading && (
          <div className="flex flex-col items-center justify-center flex-1 text-center space-y-4 opacity-60 mt-10">
            <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center">
              <BrainCircuit size={32} className="text-purple-400" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-white">Como posso ajudar?</h3>
              <p className="text-sm text-gray-400 max-w-xs mx-auto mt-2">
                Resolvo equações, converto unidades ou explico problemas matemáticos complexos.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center max-w-sm">
              <button onClick={() => setPrompt("Resolver 2x + 5 = 15")} className="text-xs bg-gray-800 px-3 py-1.5 rounded-full hover:bg-gray-700 transition">"Resolver 2x + 5 = 15"</button>
              <button onClick={() => setPrompt("Quanto é 15% de 2500?")} className="text-xs bg-gray-800 px-3 py-1.5 rounded-full hover:bg-gray-700 transition">"Quanto é 15% de 2500?"</button>
              <button onClick={() => setPrompt("Raiz quadrada de 144")} className="text-xs bg-gray-800 px-3 py-1.5 rounded-full hover:bg-gray-700 transition">"Raiz quadrada de 144"</button>
            </div>
          </div>
        )}

        {isLoading && (
           <div className="flex flex-col items-center justify-center py-12 space-y-4">
             <div className="relative w-12 h-12">
               <div className="absolute inset-0 border-t-2 border-purple-500 rounded-full animate-spin"></div>
               <div className="absolute inset-2 border-t-2 border-indigo-400 rounded-full animate-spin" style={{ animationDirection: 'reverse' }}></div>
             </div>
             <p className="text-purple-300 animate-pulse text-sm">O Gemini está pensando...</p>
           </div>
        )}

        {response && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Answer Card */}
            <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-indigo-500/30 p-5 rounded-2xl">
              <div className="text-xs text-indigo-300 font-medium uppercase tracking-wider mb-1">Resposta</div>
              <div className="text-3xl font-bold text-white mb-4">{response.answer}</div>
              <button 
                onClick={handleUseResult}
                className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition flex items-center gap-2 w-max"
              >
                Usar na Calculadora
              </button>
            </div>

            {/* Explanation Card */}
            <div className="bg-gray-800/50 p-5 rounded-2xl border border-white/5">
              <div className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-2">Explicação</div>
              <p className="text-gray-200 leading-relaxed text-sm whitespace-pre-wrap">{response.explanation}</p>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="p-4 bg-gray-900 border-t border-gray-800">
        <div className="relative">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Digite um problema matemático..."
            className="w-full bg-gray-800 text-white pl-4 pr-12 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 placeholder-gray-500 transition-all border border-gray-700 focus:border-purple-500/50"
          />
          <button 
            type="submit"
            disabled={!prompt.trim() || isLoading}
            className="absolute right-2 top-2 p-2 bg-purple-600 rounded-lg text-white hover:bg-purple-500 disabled:opacity-50 disabled:hover:bg-purple-600 transition-all active:scale-95"
          >
            <Send size={20} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default AIMode;