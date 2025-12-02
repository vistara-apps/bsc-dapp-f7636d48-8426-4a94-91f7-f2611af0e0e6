'use client';

import { CheckCircleIcon, ClockIcon, XCircleIcon } from '@heroicons/react/24/solid';

interface TransactionStatusProps {
  variant: 'pending' | 'confirmed' | 'failed';
  txHash: string;
  timestamp: string;
}

export function TransactionStatus({ variant, txHash, timestamp }: TransactionStatusProps) {
  const config = {
    pending: {
      icon: ClockIcon,
      color: 'text-yellow-500',
      bg: 'bg-yellow-500 bg-opacity-10',
      label: 'Pending',
    },
    confirmed: {
      icon: CheckCircleIcon,
      color: 'text-success',
      bg: 'bg-success bg-opacity-10',
      label: 'Confirmed',
    },
    failed: {
      icon: XCircleIcon,
      color: 'text-error',
      bg: 'bg-error bg-opacity-10',
      label: 'Failed',
    },
  };

  const { icon: Icon, color, bg, label } = config[variant];

  return (
    <div className="bg-surface rounded-lg p-4 border border-gray-800 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${bg}`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-sm font-medium ${color}`}>{label}</span>
            <span className="text-xs text-textSecondary">{timestamp}</span>
          </div>
          <a
            href={`https://bscscan.com/tx/${txHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-textSecondary hover:text-primary transition-colors font-mono"
          >
            {txHash.slice(0, 10)}...{txHash.slice(-8)}
          </a>
        </div>
      </div>
      <a
        href={`https://bscscan.com/tx/${txHash}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 bg-gray-800 text-textPrimary rounded-lg text-sm hover:bg-gray-700 transition-colors"
      >
        View
      </a>
    </div>
  );
}
