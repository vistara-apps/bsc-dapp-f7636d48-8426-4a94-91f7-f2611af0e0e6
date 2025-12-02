import { AppShell } from '@/components/AppShell';
import { DataInsights } from '@/components/DataInsights';

export default function InsightsPage() {
  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-6 py-xl">
        <div className="mb-xl">
          <h1 className="text-4xl font-semibold mb-4">Data Insights</h1>
          <p className="text-textSecondary text-lg">
            Contextualized analysis and trends from BSC blockchain data
          </p>
        </div>
        <DataInsights />
      </div>
    </AppShell>
  );
}
