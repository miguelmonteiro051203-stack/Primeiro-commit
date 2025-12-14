import React from 'react';
import { HistoryItem } from '../types';
import { Clock, Trash2, ChevronRight } from 'lucide-react';

interface HistorySidebarProps {
  isOpen: boolean;
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
  onClose: () => void;
}

const HistorySidebar: React.FC<HistorySidebarProps> = ({ isOpen, history, onSelect, onClear, onClose }) => {
  return (
    <>
      {/* Backdrop for mobile */}
      <div 
        className={`fixed inset-0 bg-black/50 z-20 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'} md:hidden`}
        onClick={onClose}
      />
      
      {/* Sidebar Panel */}
      <div className={`fixed top-0 left-0 bottom-0 w-80 bg-gray-900 z-30 transform transition-transform duration-300 ease-in-out border-r border-gray-800 flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        
        {/* Header */}
        <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-gray-900">
          <div className="flex items-center gap-2 text-cyan-400">
            <Clock size={20} />
            <h2 className="font-semibold text-lg">Histórico</h2>
          </div>
          {history.length > 0 && (
            <button 
              onClick={onClear}
              className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
              title="Limpar Histórico"
            >
              <Trash2 size={18} />
            </button>
          )}
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {history.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 gap-2 opacity-50">
              <Clock size={48} strokeWidth={1} />
              <p>Sem histórico recente</p>
            </div>
          ) : (
            history.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelect(item)}
                className="w-full text-left bg-gray-800/50 hover:bg-gray-800 p-4 rounded-xl border border-gray-700/50 hover:border-cyan-500/30 transition-all group relative overflow-hidden"
              >
                <div className="text-gray-400 text-sm mb-1 font-mono break-all">{item.expression}</div>
                <div className="text-white text-xl font-medium text-right group-hover:text-cyan-400 transition-colors">
                  = {item.result}
                </div>
                <div className="absolute top-1/2 -translate-y-1/2 right-2 opacity-0 group-hover:opacity-100 group-hover:-right-1 transition-all">
                  <ChevronRight size={16} className="text-cyan-500" />
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default HistorySidebar;