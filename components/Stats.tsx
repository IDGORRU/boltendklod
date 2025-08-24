import React from 'react';
import { BarChart3 } from 'lucide-react';
import type { CheckerStats } from '../types';

interface StatsProps {
  stats: CheckerStats;
}

export const Stats: React.FC<StatsProps> = ({ stats }) => (
  <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4">
    <div className="flex items-center gap-2 mb-4">
      <BarChart3 className="w-5 h-5 text-yellow-400" />
      <h3 className="text-lg font-semibold">Statistics</h3>
    </div>
    
    <div className="grid grid-cols-2 gap-3 text-sm">
      <div className="bg-gray-700/50 p-2 rounded">
        <div className="text-gray-400">Total</div>
        <div className="text-xl font-bold">{stats.total}</div>
      </div>
      <div className="bg-gray-700/50 p-2 rounded">
        <div className="text-gray-400">Checked</div>
        <div className="text-xl font-bold text-blue-400">{stats.checked}</div>
      </div>
      <div className="bg-gray-700/50 p-2 rounded">
        <div className="text-gray-400">Valid</div>
        <div className="text-xl font-bold text-green-400">{stats.valid}</div>
      </div>
      <div className="bg-gray-700/50 p-2 rounded">
        <div className="text-gray-400">Invalid</div>
        <div className="text-xl font-bold text-red-400">{stats.invalid}</div>
      </div>
    </div>
  </div>
);