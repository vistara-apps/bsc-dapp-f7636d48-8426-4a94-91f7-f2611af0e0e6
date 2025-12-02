'use client';

import { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/solid';

interface CreateAlertModalProps {
  onClose: () => void;
  onCreate: (alert: {
    eventType: string;
    contractAddress?: string;
    tokenAddress?: string;
    threshold: string;
    channel: string;
  }) => void;
}

export function CreateAlertModal({ onClose, onCreate }: CreateAlertModalProps) {
  const [formData, setFormData] = useState({
    eventType: 'Large Transfer',
    contractAddress: '',
    tokenAddress: '',
    threshold: '',
    channel: 'Telegram',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg max-w-md w-full p-6 border border-gray-800">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Create Alert</h2>
          <button
            onClick={onClose}
            className="p-2 text-textSecondary hover:text-textPrimary transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Event Type</label>
            <select
              value={formData.eventType}
              onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
              className="w-full px-4 py-2 bg-background border border-gray-800 rounded-lg focus:outline-none focus:border-primary"
            >
              <option>Large Transfer</option>
              <option>New Liquidity Pool</option>
              <option>Contract Interaction</option>
              <option>Whale Movement</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Token Address (Optional)</label>
            <input
              type="text"
              value={formData.tokenAddress}
              onChange={(e) => setFormData({ ...formData, tokenAddress: e.target.value })}
              placeholder="0x..."
              className="w-full px-4 py-2 bg-background border border-gray-800 rounded-lg focus:outline-none focus:border-primary font-mono"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Contract Address (Optional)</label>
            <input
              type="text"
              value={formData.contractAddress}
              onChange={(e) => setFormData({ ...formData, contractAddress: e.target.value })}
              placeholder="0x..."
              className="w-full px-4 py-2 bg-background border border-gray-800 rounded-lg focus:outline-none focus:border-primary font-mono"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Threshold</label>
            <input
              type="text"
              value={formData.threshold}
              onChange={(e) => setFormData({ ...formData, threshold: e.target.value })}
              placeholder="e.g., 100000 USDT"
              required
              className="w-full px-4 py-2 bg-background border border-gray-800 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Alert Channel</label>
            <select
              value={formData.channel}
              onChange={(e) => setFormData({ ...formData, channel: e.target.value })}
              className="w-full px-4 py-2 bg-background border border-gray-800 rounded-lg focus:outline-none focus:border-primary"
            >
              <option>Telegram</option>
              <option>Discord</option>
              <option>Email</option>
              <option>Webhook</option>
            </select>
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
              Create Alert
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
