import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react';

interface NotificationProps {
  show: boolean;
  title: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  onHide: () => void;
}

export const Notification: React.FC<NotificationProps> = ({ 
  show, 
  title, 
  message, 
  type, 
  onHide 
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        setTimeout(onHide, 300);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [show, onHide]);

  if (!show) return null;

  const getIcon = () => {
    switch (type) {
      case 'success': return <CheckCircle className="w-6 h-6 text-green-400" />;
      case 'error': return <XCircle className="w-6 h-6 text-red-400" />;
      case 'warning': return <AlertTriangle className="w-6 h-6 text-yellow-400" />;
      default: return <Info className="w-6 h-6 text-blue-400" />;
    }
  };

  return (
    <div className={`fixed top-5 right-5 z-50 bg-gray-800 border border-gray-600 rounded-lg p-4 shadow-lg max-w-sm transition-transform duration-300 ${
      visible ? 'transform translate-x-0' : 'transform translate-x-full'
    }`}>
      <div className="flex items-center gap-3">
        {getIcon()}
        <div>
          <div className="font-semibold text-white">{title}</div>
          <div className="text-sm text-gray-300">{message}</div>
        </div>
      </div>
    </div>
  );
};