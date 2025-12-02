'use client';

import { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/solid';

interface ActionConfigFormProps {
  variant: 'create' | 'edit';
  onClose: () => void;
  onSubmit: (action: {
    name: string;
    triggerCondition: string;
    actionType: string;
  }) => void;
}

export function ActionConfigForm({ variant, onClose, onSubmit }: ActionConfigFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    triggerCondition: '',
    actionType: '',
    contractAddress: '',
    methodName: '',
    gasLimit: '300000',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name: formData.name,
      triggerCondition: formData.triggerCondition,
      actionType: formData.actionType,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg max-w-2xl w-full p-6 border border-gray-800 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">
            {variant === 'create' ? 'Create' : 'Edit'} Automated Action
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-textSecondary hover:text-textPrimary transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Action Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Auto Swap on Price Alert"
              required
              className="w-full px-4 py-2 bg-background border border-gray-800 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Trigger Condition</label>
            <input
              type="text"
              value={formData.triggerCondition}
              onChange={(e) => setFormData({ ...formData, triggerCondition: e.target.value })}
              placeholder="e.g., BNB price > $600"
              required
              className="w-full px-4 py-2 bg-background border border-gray-800 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Action Type</label>
            <select
              value={formData.actionType}
              onChange={(e) => setFormData({ ...formData, actionType: e.target.value })}
              className="w-full px-4 py-2 bg-background border border-gray-800 rounded-lg focus:outline-none focus:border-primary"
            >
              <option value="">Select action type</option>
              <option>Swap Tokens</option>
              <option>Add Liquidity</option>
              <option>Remove Liquidity</option>
              <option>Call Contract Function</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Contract Address</label>
            <input
              type="text"
              value={formData.contractAddress}
              onChange={(e) => setFormData({ ...formData, contractAddress: e.target.value })}
              placeholder="0x..."
              className="w-full px-4 py-2 bg-background border border-gray-800 rounded-lg focus:outline-none focus:border-primary font-mono"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Method Name</label>
            <input
              type="text"
              value={formData.methodName}
              onChange={(e) => setFormData({ ...formData, methodName: e.target.value })}
              placeholder="e.g., swapExactTokensForTokens"
              className="w-full px-4 py-2 bg-background border border-gray-800 rounded-lg focus:outline-none focus:border-primary font-mono"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Gas Limit</label>
            <input
              type="text"
              value={formData.gasLimit}
              onChange={(e) => setFormData({ ...formData, gasLimit: e.target.value })}
              placeholder="300000"
              className="w-full px-4 py-2 bg-background border border-gray-800 rounded-lg focus:outline-none focus:border-primary font-mono"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-gray-800 text-textPrimary rounded-lg hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-background rounded-lg font-semibold hover:bg-accent transition-colors"
            >
              {variant === 'create' ? 'Create' : 'Save'} Action
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
