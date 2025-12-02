'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { ChartBarIcon, BellIcon, BoltIcon, CodeBracketIcon } from '@heroicons/react/24/solid';

const navItems = [
  { href: '/', label: 'Home', icon: null },
  { href: '/alerts', label: 'Alerts', icon: BellIcon },
  { href: '/insights', label: 'Insights', icon: ChartBarIcon },
  { href: '/actions', label: 'Actions', icon: BoltIcon },
  { href: '/contracts', label: 'Contracts', icon: CodeBracketIcon },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="bg-surface border-b border-gray-800 sticky top-0 z-50 backdrop-blur-lg bg-opacity-90">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-xl">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <BoltIcon className="w-6 h-6 text-background" />
              </div>
              <span className="text-xl font-semibold hidden sm:block">BSC Agent</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-150 ${
                      isActive
                        ? 'bg-primary bg-opacity-10 text-primary'
                        : 'text-textSecondary hover:text-textPrimary hover:bg-gray-800'
                    }`}
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <ConnectButton />
        </div>
      </div>
    </nav>
  );
}
