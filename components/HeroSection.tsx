'use client';

import { BoltIcon, ChartBarIcon, BellIcon, CodeBracketIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

export function HeroSection() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      
      <div className="relative max-w-7xl mx-auto px-6 py-2xl">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-surface px-4 py-2 rounded-full border border-gray-800 mb-lg">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-sm text-textSecondary">Live on BSC Mainnet</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Intelligent BSC Agent
          </h1>
          
          <p className="text-xl text-textSecondary mb-xl max-w-2xl mx-auto leading-relaxed">
            Empowering dApps with intelligent, context-aware BSC data retrieval and automated smart contract interaction
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-2xl">
            <Link
              href="/alerts"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-background rounded-lg font-semibold hover:bg-accent transition-all duration-150 shadow-button hover:shadow-lg hover:scale-105"
            >
              Get Started
            </Link>
            <Link
              href="/insights"
              className="w-full sm:w-auto px-8 py-4 bg-surface text-textPrimary rounded-lg font-semibold border border-gray-800 hover:border-primary transition-all duration-150"
            >
              View Insights
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { icon: BellIcon, label: 'Real-time Alerts', color: 'from-blue-500 to-blue-600' },
              { icon: ChartBarIcon, label: 'Data Analysis', color: 'from-green-500 to-green-600' },
              { icon: BoltIcon, label: 'Auto Actions', color: 'from-yellow-500 to-yellow-600' },
              { icon: CodeBracketIcon, label: 'Smart Contracts', color: 'from-purple-500 to-purple-600' },
            ].map((item, index) => (
              <div key={index} className="bg-surface rounded-lg p-4 border border-gray-800 hover:border-gray-700 transition-all duration-150">
                <div className={`w-10 h-10 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center mb-3 mx-auto`}>
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-sm text-textSecondary">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
