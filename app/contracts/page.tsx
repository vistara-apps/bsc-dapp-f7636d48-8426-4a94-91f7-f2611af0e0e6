import { AppShell } from '@/components/AppShell';
import { SmartContractInteraction } from '@/components/SmartContractInteraction';

export default function ContractsPage() {
  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-6 py-xl">
        <div className="mb-xl">
          <h1 className="text-4xl font-semibold mb-4">Smart Contract Interaction</h1>
          <p className="text-textSecondary text-lg">
            Interact with any BSC smart contract through an auto-generated interface
          </p>
        </div>
        <SmartContractInteraction />
      </div>
    </AppShell>
  );
}
