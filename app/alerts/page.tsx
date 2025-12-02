import { AppShell } from '@/components/AppShell';
import { AlertsManager } from '@/components/AlertsManager';

export default function AlertsPage() {
  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-6 py-xl">
        <div className="mb-xl">
          <h1 className="text-4xl font-semibold mb-4">Alert Management</h1>
          <p className="text-textSecondary text-lg">
            Configure intelligent alerts for on-chain events and get notified instantly
          </p>
        </div>
        <AlertsManager />
      </div>
    </AppShell>
  );
}
