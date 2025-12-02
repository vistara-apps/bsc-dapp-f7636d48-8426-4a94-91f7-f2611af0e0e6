'use client';

import { useState } from 'react';
import { ActionConfigForm } from './ActionConfigForm';
import { TransactionStatus } from './TransactionStatus';
import { PlusIcon } from '@heroicons/react/24/solid';
import { useAccount } from 'wagmi';

interface Action {
  id: string;
  name: string;
  triggerCondition: string;
  actionType: string;
  status: 'enabled' | 'disabled';
  lastExecution?: string;
}

export function AutomatedActions() {
  const { isConnected } = useAccount();
  const [showForm, setShowForm] = useState(false);
  const [actions, setActions] = useState<Action[]>([
    {
      id: '1',
      name: 'Auto Swap on Price Alert',
      triggerCondition: 'BNB price > $600',
      actionType: 'Swap 1 BNB for CAKE',
      status: 'enabled',
      lastExecution: '2024-01-15 14:30:00',
    },
  ]);

  const handleCreateAction = (action: Omit<Action, 'id' | 'status'>) => {
    const newAction: Action = {
      ...action,
      id: Date.now().toString(),
      status: 'enabled',
    };
    setActions([...actions, newAction]);
    setShowForm(false);
  };

  const handleToggleStatus = (id: string) => {
    setActions(actions.map(action =>
      action.id === id
        ? { ...action, status: action.status === 'enabled' ? 'disabled' : 'enabled' }
        : action
    ));
  };

  if (!isConnected) {
    return (
      <div className="bg-surface rounded-lg p-xl border border-gray-800 text-center">
        <p className="text-textSecondary mb-4">Connect your wallet to manage automated actions</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-lg">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Your Actions</h2>
          <p className="text-textSecondary">
            {actions.filter(a => a.status === 'enabled').length} active actions
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-background rounded-lg font-semibold hover:bg-accent transition-all duration-150 shadow-button"
        >
          <PlusIcon className="w-5 h-5" />
          Create Action
        </button>
      </div>

      <div className="space-y-4 mb-lg">
        {actions.map(action => (
          <div key={action.id} className="bg-surface rounded-lg p-6 border border-gray-800">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold mb-2">{action.name}</h3>
                <p className="text-textSecondary text-sm mb-1">
                  <span className="font-medium">Trigger:</span> {action.triggerCondition}
                </p>
                <p className="text-textSecondary text-sm">
                  <span className="font-medium">Action:</span> {action.actionType}
                </p>
              </div>
              <button
                onClick={() => handleToggleStatus(action.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-150 ${
                  action.status === 'enabled'
                    ? 'bg-success bg-opacity-10 text-success hover:bg-opacity-20'
                    : 'bg-gray-800 text-textSecondary hover:bg-gray-700'
                }`}
              >
                {action.status === 'enabled' ? 'Enabled' : 'Disabled'}
              </button>
            </div>
            {action.lastExecution && (
              <div className="text-sm text-textSecondary">
                Last executed: {action.lastExecution}
              </div>
            )}
          </div>
        ))}
      </div>

      {showForm && (
        <ActionConfigForm
          variant="create"
          onClose={() => setShowForm(false)}
          onSubmit={handleCreateAction}
        />
      )}

      <div className="mt-xl">
        <h3 className="text-xl font-semibold mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          <TransactionStatus
            variant="confirmed"
            txHash="0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef"
            timestamp="2024-01-15 14:30:00"
          />
          <TransactionStatus
            variant="pending"
            txHash="0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890"
            timestamp="2024-01-15 14:25:00"
          />
        </div>
      </div>
    </div>
  );
}
