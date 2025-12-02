'use client';

import { useState } from 'react';
import { DataInsightPanel } from './DataInsightPanel';
import { ChartBarIcon, TableCellsIcon, DocumentTextIcon } from '@heroicons/react/24/solid';
import { useAccount } from 'wagmi';

export function DataInsights() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState<'chart' | 'table' | 'text'>('chart');

  const mockData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    values: [12500, 15200, 18900, 16400, 21300, 19800, 23400],
  };

  if (!isConnected) {
    return (
      <div className="bg-surface rounded-lg p-xl border border-gray-800 text-center">
        <p className="text-textSecondary mb-4">Connect your wallet to view data insights</p>
      </div>
    );
  }

  return (
    <div>
      <div className="bg-surface rounded-lg p-6 border border-gray-800 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setActiveTab('chart')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-150 ${
              activeTab === 'chart'
                ? 'bg-primary bg-opacity-10 text-primary'
                : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            <ChartBarIcon className="w-5 h-5" />
            Chart
          </button>
          <button
            onClick={() => setActiveTab('table')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-150 ${
              activeTab === 'table'
                ? 'bg-primary bg-opacity-10 text-primary'
                : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            <TableCellsIcon className="w-5 h-5" />
            Table
          </button>
          <button
            onClick={() => setActiveTab('text')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-150 ${
              activeTab === 'text'
                ? 'bg-primary bg-opacity-10 text-primary'
                : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            <DocumentTextIcon className="w-5 h-5" />
            Summary
          </button>
        </div>

        <DataInsightPanel variant={activeTab} data={mockData} />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { label: 'Total Volume', value: '$127.5M', change: '+12.5%', positive: true },
          { label: 'Active Wallets', value: '45,231', change: '+8.3%', positive: true },
          { label: 'Avg Transaction', value: '$2,821', change: '-3.2%', positive: false },
        ].map((stat, index) => (
          <div key={index} className="bg-surface rounded-lg p-6 border border-gray-800">
            <div className="text-textSecondary text-sm mb-2">{stat.label}</div>
            <div className="text-3xl font-bold mb-2">{stat.value}</div>
            <div className={`text-sm ${stat.positive ? 'text-success' : 'text-error'}`}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
