import React from 'react';
import { Play, Square } from 'lucide-react';

interface MainControlsProps {
  isChecking: boolean;
  onStart: () => void;
  onStop: () => void;
  canStart: boolean;
}

export const MainControls: React.FC<MainControlsProps> = ({ 
  isChecking, 
  onStart, 
  onStop, 
  canStart 
}) => (
  <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4">
    <h3 className="text-lg font-semibold mb-4">Main Controls</h3>
    
    <div className="flex gap-3">
      <button
        onClick={onStart}
        disabled={!canStart || isChecking}
        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
      >
        <Play className="w-4 h-4" />
        {isChecking ? 'Checking...' : 'Start Check'}
      </button>
      
      <button
        onClick={onStop}
        disabled={!isChecking}
        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
      >
        <Square className="w-4 h-4" />
        Stop
      </button>
    </div>
  </div>
);