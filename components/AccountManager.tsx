import React, { useState } from 'react';
import { Users } from 'lucide-react';
import type { EmailAccount } from '../types';

interface AccountManagerProps {
  accounts: EmailAccount[];
  onAccountsChange: (accounts: EmailAccount[]) => void;
}

export const AccountManager: React.FC<AccountManagerProps> = ({ 
  accounts, 
  onAccountsChange 
}) => {
  const [bulkText, setBulkText] = useState('');
  
  const addBulkAccounts = () => {
    if (!bulkText.trim()) return;
    
    const lines = bulkText.trim().split('\n');
    const newAccounts: EmailAccount[] = [];
    
    lines.forEach(line => {
      const [email, password] = line.split(':').map(s => s.trim());
      if (email && password) {
        newAccounts.push({
          id: crypto.randomUUID(),
          email,
          password,
          status: 'pending',
          createdAt: new Date().toISOString()
        });
      }
    });
    
    onAccountsChange([...accounts, ...newAccounts]);
    setBulkText('');
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4">
        <Users className="w-5 h-5 text-green-400" />
        <h3 className="text-lg font-semibold">Account Manager</h3>
      </div>
      
      <div className="space-y-3">
        <textarea
          placeholder="Enter accounts (email:password format, one per line)"
          value={bulkText}
          onChange={(e) => setBulkText(e.target.value)}
          className="w-full h-32 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 resize-none focus:outline-none focus:border-blue-500"
        />
        
        <button
          onClick={addBulkAccounts}
          className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
        >
          Add Accounts ({accounts.length} total)
        </button>
        
        <div className="max-h-32 overflow-y-auto space-y-1">
          {accounts.slice(0, 5).map(account => (
            <div key={account.id} className="text-sm text-gray-300 bg-gray-700/50 px-2 py-1 rounded">
              {account.email} - {account.status}
            </div>
          ))}
          {accounts.length > 5 && (
            <div className="text-sm text-gray-400">...and {accounts.length - 5} more</div>
          )}
        </div>
      </div>
    </div>
  );
};