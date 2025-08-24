import React, { useState } from 'react';
import { Shield } from 'lucide-react';
import type { ProxyServer } from '../types';

interface ProxyManagerProps {
  proxies: ProxyServer[];
  onProxiesChange: (proxies: ProxyServer[]) => void;
  rotationEnabled: boolean;
  onRotationToggle: (enabled: boolean) => void;
}

export const ProxyManager: React.FC<ProxyManagerProps> = ({ 
  proxies, 
  onProxiesChange, 
  rotationEnabled, 
  onRotationToggle 
}) => {
  const [proxyText, setProxyText] = useState('');
  
  const addProxies = () => {
    if (!proxyText.trim()) return;
    
    const lines = proxyText.trim().split('\n');
    const newProxies: ProxyServer[] = [];
    
    lines.forEach(line => {
      const parts = line.split(':');
      if (parts.length >= 2) {
        const [host, portStr, username, password] = parts;
        const port = parseInt(portStr);
        if (host && !isNaN(port)) {
          newProxies.push({
            id: crypto.randomUUID(),
            host: host.trim(),
            port,
            username: username?.trim(),
            password: password?.trim(),
            type: 'http',
            status: 'inactive'
          });
        }
      }
    });
    
    onProxiesChange([...proxies, ...newProxies]);
    setProxyText('');
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-5 h-5 text-purple-400" />
        <h3 className="text-lg font-semibold">Proxy Manager</h3>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={rotationEnabled}
            onChange={(e) => onRotationToggle(e.target.checked)}
            className="w-4 h-4"
          />
          <label className="text-sm text-gray-300">Enable proxy rotation</label>
        </div>
        
        <textarea
          placeholder="Enter proxies (host:port:username:password format, one per line)"
          value={proxyText}
          onChange={(e) => setProxyText(e.target.value)}
          className="w-full h-24 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 resize-none focus:outline-none focus:border-blue-500"
        />
        
        <button
          onClick={addProxies}
          className="w-full px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          Add Proxies ({proxies.length} total)
        </button>
      </div>
    </div>
  );
};