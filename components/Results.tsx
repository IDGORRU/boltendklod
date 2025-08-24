import React from 'react';
import type { CheckResult, EmailAccount } from '../types';

interface ResultsProps {
  results: CheckResult[];
  accounts: EmailAccount[];
  onClear: () => void;
}

export const Results: React.FC<ResultsProps> = ({ results, accounts, onClear }) => {
  const getAccountEmail = (accountId: string) => {
    return accounts.find(a => a.id === accountId)?.email || 'Unknown';
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Results</h3>
        <button
          onClick={onClear}
          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded"
        >
          Clear
        </button>
      </div>
      
      <div className="h-64 overflow-y-auto space-y-2">
        {results.map(result => (
          <div key={result.id} className="bg-gray-700/50 p-3 rounded text-sm">
            <div className="flex items-center justify-between mb-1">
              <span className="font-medium">{getAccountEmail(result.accountId)}</span>
              <span className={`px-2 py-1 rounded text-xs ${
                result.status === 'success' ? 'bg-green-600' : 'bg-red-600'
              }`}>
                {result.status}
              </span>
            </div>
            <div className="text-gray-400 text-xs">
              Provider: {result.details.provider} | Time: {result.details.responseTime}ms
              {result.details.errorMessage && (
                <div className="text-red-400 mt-1">{result.details.errorMessage}</div>
              )}
            </div>
          </div>
        ))}
        {results.length === 0 && (
          <div className="text-gray-500 text-center py-8">No results yet</div>
        )}
      </div>
    </div>
  );
};