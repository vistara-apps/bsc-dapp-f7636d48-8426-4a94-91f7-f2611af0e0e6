'use client';

import { useState } from 'react';
import { AlertCard } from './AlertCard';
import { CreateAlertModal } from './CreateAlertModal';
import { PlusIcon } from '@heroicons/react/24/solid';
import { useAccount } from 'wagmi';

interface Alert {
  id: string;
  eventType: string;
  contractAddress?: string;
  tokenAddress?: string;
  threshold: string;
  channel: string;
  status: 'active' | 'inactive';
}

export function AlertsManager() {
  const { isConnected } = useAccount();
  const [showModal, setShowModal] = useState(false);
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      eventType: 'Large Transfer',
      tokenAddress: '0x55d398326f99059fF775485246999027B3197955',
      threshold: '100000 USDT',
      channel: 'Telegram',
      status: 'active',
    },
    {
      id: '2',
      eventType: 'New Liquidity Pool',
      contractAddress: '0x10ED43C718714eb63d5aA57B78B54704E256024E',
      threshold: '50000 USD',
      channel: 'Discord',
      status: 'active',
    },
  ]);

  const handleCreateAlert = (alert: Omit<Alert, 'id' | 'status'>) => {
    const newAlert: Alert = {
      ...alert,
      id: Date.now().toString(),
      status: 'active',
    };
    setAlerts([...alerts, newAlert]);
    setShowModal(false);
  };

  const handleToggleStatus = (id: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === id 
        ? { ...alert, status: alert.status === 'active' ? 'inactive' : 'active' }
        : alert
    ));
  };

  const handleDelete = (id: string) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  if (!isConnected) {
    return (
      <div className="bg-surface rounded-lg p-xl border border-gray-800 text-center">
        <p className="text-textSecondary mb-4">Connect your wallet to manage alerts</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-lg">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Your Alerts</h2>
          <p className="text-textSecondary">
            {alerts.filter(a => a.status === 'active').length} active alerts
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-background rounded-lg font-semibold hover:bg-accent transition-all duration-150 shadow-button"
        >
          <PlusIcon className="w-5 h-5" />
          Create Alert
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {alerts.map(alert => (
          <AlertCard
            key={alert.id}
            alert={alert}
            onToggleStatus={handleToggleStatus}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {alerts.length === 0 && (
        <div className="bg-surface rounded-lg p-xl border border-gray-800 text-center">
          <p className="text-textSecondary mb-4">No alerts configured yet</p>
          <button
            onClick={() => setShowModal(true)}
            className="px-6 py-3 bg-primary text-background rounded-lg font-semibold hover:bg-accent transition-all duration-150"
          >
            Create Your First Alert
          </button>
        </div>
      )}

      {showModal && (
        <CreateAlertModal
          onClose={() => setShowModal(false)}
          onCreate={handleCreateAlert}
        />
      )}
    </div>
  );
}
