'use client';

import { useEffect, useState } from 'react';

export function StatsSection() {
  const [stats, setStats] = useState({
    alerts: 0,
    queries: 0,
    actions: 0,
    contracts: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats({
        alerts: Math.floor(Math.random() * 1000) + 5000,
        queries: Math.floor(Math.random() * 500) + 2000,
        actions: Math.floor(Math.random() * 300) + 1000,
        contracts: Math.floor(Math.random() * 100) + 500,
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-surface border-y border-gray-800 py-xl">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Active Alerts', value: stats.alerts.toLocaleString(), suffix: '+' },
            { label: 'Data Queries', value: stats.queries.toLocaleString(), suffix: '+' },
            { label: 'Auto Actions', value: stats.actions.toLocaleString(), suffix: '+' },
            { label: 'Contracts', value: stats.contracts.toLocaleString(), suffix: '+' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-sm text-textSecondary">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
