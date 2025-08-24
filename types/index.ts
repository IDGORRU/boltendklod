export interface EmailAccount {
  id: string;
  email: string;
  password: string;
  status: 'pending' | 'checking' | 'valid' | 'invalid' | 'error';
  provider?: string;
  protocol?: string;
  lastChecked?: string;
  errorMessage?: string;
  messageCount?: number;
  createdAt: string;
}

export interface ProxyServer {
  id: string;
  host: string;
  port: number;
  username?: string;
  password?: string;
  type: 'http' | 'https' | 'socks4' | 'socks5';
  status: 'active' | 'inactive' | 'error';
  lastUsed?: string;
  responseTime?: number;
}

export interface CheckResult {
  id: string;
  accountId: string;
  status: 'success' | 'failed' | 'error';
  details: {
    provider: string;
    protocol: string;
    messageCount?: number;
    errorMessage?: string;
    responseTime: number;
  };
  timestamp: string;
}

export interface Keyword {
  id: string;
  word: string;
  action: 'skip' | 'flag';
  category: string;
}

export interface CheckerStats {
  total: number;
  checked: number;
  valid: number;
  invalid: number;
  errors: number;
  inProgress: number;
}

export interface CheckerSettings {
  id: string;
  apiKey: string;
  aiModel: string;
  protocols: {
    imap: boolean;
    pop3: boolean;
    smtp: boolean;
  };
  threading: {
    maxThreads: number;
    timeout: number;
  };
  parser: {
    enabled: boolean;
    saveAttachments: boolean;
  };
  proxy: {
    enabled: boolean;
    rotation: boolean;
  };
}

export interface TerminalEntry {
  id: string;
  message: string;
  type: 'info' | 'success' | 'error' | 'warning';
  timestamp: string;
}

export interface NotificationState {
  show: boolean;
  title: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}