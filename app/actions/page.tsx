import { AppShell } from '@/components/AppShell';
import { AutomatedActions } from '@/components/AutomatedActions';

export default function ActionsPage() {
  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-6 py-xl">
        <div className="mb-xl">
          <h1 className="text-4xl font-semibold mb-4">Automated Actions</h1>
          <p className="text-textSecondary text-lg">
            Set up intelligent agents to execute transactions based on predefined conditions
          </p>
        </div>
        <AutomatedActions />
      </div>
    </AppShell>
  );
}
