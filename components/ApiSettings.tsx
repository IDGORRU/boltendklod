import React from 'react';
import { Settings } from 'lucide-react';
import type { CheckerSettings } from '../types';

interface ApiSettingsProps {
  settings: CheckerSettings;
  onSettingsChange: (settings: CheckerSettings) => void;
  onTestApi: () => void;
}

export const ApiSettings: React.FC<ApiSettingsProps> = ({ 
  settings, 
  onSettingsChange, 
  onTestApi 
}) => (
  <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4">
    <div className="flex items-center gap-2 mb-4">
      <Settings className="w-5 h-5 text-blue-400" />
      <h3 className="text-lg font-semibold">API Settings</h3>
    </div>
    
    <div className="space-y-3">
      <input
        type="password"
        placeholder="API Key"
        value={settings.apiKey}
        onChange={(e) => onSettingsChange({ ...settings, apiKey: e.target.value })}
        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
      />
      
      <select
        value={settings.aiModel}
        onChange={(e) => onSettingsChange({ ...settings, aiModel: e.target.value })}
        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
      >
        <option value="meta-llama/llama-3.2-3b-instruct:free">Llama 3.2 3B</option>
        <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
        <option value="claude-3-haiku">Claude 3 Haiku</option>
      </select>
      
      <button
        onClick={onTestApi}
        className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
      >
        Test API Connection
      </button>
    </div>
  </div>
);