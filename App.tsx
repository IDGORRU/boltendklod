import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { ApiSettings } from './components/ApiSettings';
import { AccountManager } from './components/AccountManager';
import { ProxyManager } from './components/ProxyManager';
import { Stats } from './components/Stats';
import { Terminal } from './components/Terminal';
import { Results } from './components/Results';
import { MainControls } from './components/MainControls';
import { Notification } from './components/Notification';
import { EmailCheckerService } from './services/EmailCheckerService';
import type { 
  EmailAccount, 
  ProxyServer, 
  CheckResult, 
  Keyword, 
  CheckerStats, 
  CheckerSettings, 
  TerminalEntry, 
  NotificationState 
} from './types';

function App() {
  const [accounts, setAccounts] = useState<EmailAccount[]>([]);
  const [proxies, setProxies] = useState<ProxyServer[]>([]);
  const [results, setResults] = useState<CheckResult[]>([]);
  const [keywords, setKeywords] = useState<Keyword[]>([]);
  const [terminalEntries, setTerminalEntries] = useState<TerminalEntry[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [proxyRotation, setProxyRotation] = useState(true);
  
  const [settings, setSettings] = useState<CheckerSettings>({
    id: '1',
    apiKey: '',
    aiModel: 'meta-llama/llama-3.2-3b-instruct:free',
    protocols: { imap: true, pop3: false, smtp: true },
    threading: { maxThreads: 5, timeout: 30 },
    parser: { enabled: false, saveAttachments: false },
    proxy: { enabled: true, rotation: true }
  });

  const [stats, setStats] = useState<CheckerStats>({
    total: 0,
    checked: 0,
    valid: 0,
    invalid: 0,
    errors: 0,
    inProgress: 0
  });

  const [notification, setNotification] = useState<NotificationState>({
    show: false,
    title: '',
    message: '',
    type: 'info'
  });

  const logToTerminal = useCallback((message: string, type: 'info' | 'success' | 'error' | 'warning' = 'info') => {
    setTerminalEntries(prev => [...prev, {
      id: crypto.randomUUID(),
      message,
      type,
      timestamp: new Date().toISOString()
    }]);
  }, []);

  const showNotification = useCallback((title: string, message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info') => {
    setNotification({ show: true, title, message, type });
  }, []);

  useEffect(() => {
    logToTerminal('System initialized', 'success');
  }, [logToTerminal]);

  useEffect(() => {
    setStats(prev => ({
      ...prev,
      total: accounts.length,
      valid: results.filter(r => r.status === 'success').length,
      invalid: results.filter(r => r.status === 'failed').length,
      errors: results.filter(r => r.status === 'error').length,
      checked: results.length
    }));
  }, [accounts, results]);

  const testApi = async () => {
    if (!settings.apiKey) {
      logToTerminal('API key not set', 'error');
      showNotification('Error', 'API key not set', 'error');
      return;
    }

    logToTerminal('Testing API connection...', 'info');
    
    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${settings.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: settings.aiModel,
          messages: [{ role: 'user', content: 'Test' }],
          max_tokens: 5
        })
      });

      if (response.ok) {
        logToTerminal('✓ API connection successful', 'success');
        showNotification('Success', 'API connection established', 'success');
      } else {
        logToTerminal(`✗ API error: ${response.status}`, 'error');
        showNotification('API Error', `Error code: ${response.status}`, 'error');
      }
    } catch (error) {
      logToTerminal(`✗ Connection error: ${error}`, 'error');
      showNotification('Error', 'Failed to connect to API', 'error');
    }
  };

  const startChecking = async () => {
    if (accounts.length === 0) {
      logToTerminal('Add accounts to check', 'warning');
      showNotification('Warning', 'Add accounts to check', 'warning');
      return;
    }

    if (!settings.apiKey) {
      logToTerminal('Configure API key before starting', 'error');
      showNotification('Error', 'Configure API key', 'error');
      return;
    }

    setIsChecking(true);
    setResults([]);
    logToTerminal(`Starting check of ${accounts.length} accounts...`, 'info');

    const checker = new EmailCheckerService(settings.apiKey, settings.aiModel);
    const activeProxies = proxies.filter(p => p.status === 'active');
    if (activeProxies.length > 0) {
      checker.setProxies(activeProxies);
    }

    const batchSize = settings.threading.maxThreads;
    for (let i = 0; i < accounts.length && isChecking; i += batchSize) {
      const batch = accounts.slice(i, i + batchSize);
      const promises = batch.map(account => checker.checkEmailAccount(account));
      
      try {
        const batchResults = await Promise.allSettled(promises);
        
        batchResults.forEach((result, index) => {
          const account = batch[index];
          if (result.status === 'fulfilled') {
            const checkResult = result.value;
            setResults(prev => [...prev, checkResult]);
            logToTerminal(`✓ ${account.email} - ${checkResult.status}`, checkResult.status === 'success' ? 'success' : 'error');
          } else {
            logToTerminal(`Error checking ${account.email}: ${result.reason}`, 'error');
          }
        });

        if (i + batchSize < accounts.length) {
          await new Promise(resolve => setTimeout(resolve, 2000));
        }
      } catch (error) {
        logToTerminal(`Batch processing error: ${error}`, 'error');
      }
    }

    if (isChecking) {
      logToTerminal('Check completed', 'success');
      showNotification('Completed', 'Account check completed', 'success');
    }

    setIsChecking(false);
  };

  const stopChecking = () => {
    setIsChecking(false);
    logToTerminal('Check stopped', 'warning');
  };

  const canStart = accounts.length > 0 && settings.apiKey.trim().length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto p-4 max-w-7xl">
        <Header />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-4">
            <ApiSettings 
              settings={settings} 
              onSettingsChange={setSettings} 
              onTestApi={testApi} 
            />
            <AccountManager 
              accounts={accounts} 
              onAccountsChange={setAccounts} 
            />
            <ProxyManager 
              proxies={proxies} 
              onProxiesChange={setProxies} 
              rotationEnabled={proxyRotation} 
              onRotationToggle={setProxyRotation} 
            />
          </div>

          {/* Middle Column */}
          <div className="lg:col-span-1 space-y-4">
            <Stats stats={stats} />
            <Terminal 
              entries={terminalEntries} 
              onClear={() => setTerminalEntries([])} 
            />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1 space-y-4">
            <Results 
              results={results} 
              accounts={accounts} 
              onClear={() => setResults([])} 
            />
            <MainControls 
              isChecking={isChecking} 
              onStart={startChecking} 
              onStop={stopChecking} 
              canStart={canStart} 
            />
          </div>
        </div>
      </div>

      <Notification 
        show={notification.show} 
        title={notification.title} 
        message={notification.message} 
        type={notification.type} 
        onHide={() => setNotification(prev => ({ ...prev, show: false }))} 
      />
    </div>
  );
}

export default App;