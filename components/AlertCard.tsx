'use client';

import { BellIcon, TrashIcon } from '@heroicons/react/24/solid';

interface Alert {
  id: string;
  eventType: string;
  contractAddress?: string;
  tokenAddress?: string;
  threshold: string;
  channel: string;
  status: 'active' | 'inactive';
}

interface AlertCardProps {
  alert: Alert;
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
  variant?: 'default' | 'compact';
}

export function AlertCard({ alert, onToggleStatus, onDelete, variant = 'default' }: AlertCardProps) {
  return (
    <div className="bg-surface rounded-lg p-6 border border-gray-800 hover:border-gray-700 transition-all duration-150 shadow-card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            alert.status === 'active' ? 'bg-success bg-opacity-10' : 'bg-gray-800'
          }`}>
            <BellIcon className={`w-5 h-5 ${alert.status === 'active' ? 'text-success' : 'text-gray-500'}`} />
          </div>
          <div>
            <h3 className="font-semibold">{alert.eventType}</h3>
            <p className="text-sm text-textSecondary">{alert.channel}</p>
          </div>
        </div>
        <button
          onClick={() => onDelete(alert.id)}
          className="p-2 text-textSecondary hover:text-error transition-colors"
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-2 mb-4">
        {alert.tokenAddress && (
          <div className="text-sm">
            <span className="text-textSecondary">Token: </span>
            <span className="text-textPrimary font-mono">{alert.tokenAddress.slice(0, 10)}...</span>
          </div>
        )}
        {alert.contractAddress && (
          <div className="text-sm">
            <span className="text-textSecondary">Contract: </span>
            <span className="text-textPrimary font-mono">{alert.contractAddress.slice(0, 10)}...</span>
          </div>
        )}
        <div className="text-sm">
          <span className="text-textSecondary">Threshold: </span>
          <span className="text-textPrimary font-semibold">{alert.threshold}</span>
        </div>
      </div>

      <button
        onClick={() => onToggleStatus(alert.id)}
        className={`w-full py-2 rounded-lg font-medium transition-all duration-150 ${
          alert.status === 'active'
            ? 'bg-success bg-opacity-10 text-success hover:bg-opacity-20'
            : 'bg-gray-800 text-textSecondary hover:bg-gray-700'
        }`}
      >
        {alert.status === 'active' ? 'Active' : 'Inactive'}
      </button>
    </div>
  );
}
