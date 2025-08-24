import React from 'react';
import { Monitor } from 'lucide-react';
import type { TerminalEntry } from '../types';

interface TerminalProps {
  entries: TerminalEntry[];
  onClear: () => void;
}

export const Terminal: React.FC<TerminalProps> = ({ entries, onClear }) => (
  <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <Monitor className="w-5 h-5 text-gray-400" />
        <h3 className="text-lg font-semibold">Terminal</h3>
      </div>
      <button
        onClick={onClear}
        className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded"
      >
        Clear
      </button>
    </div>
    
    <div className="h-64 overflow-y-auto bg-black/50 rounded p-3 font-mono text-sm">
      {entries.map(entry => {
        const color = {
          info: 'text-gray-300',
          success: 'text-green-400',
          error: 'text-red-400',
          warning: 'text-yellow-400'
        }[entry.type];
        
        return (
          <div key={entry.id} className={`${color} mb-1`}>
            <span className="text-gray-500">[{new Date(entry.timestamp).toLocaleTimeString()}]</span> {entry.message}
          </div>
        );
      })}
    </div>
  </div>
);