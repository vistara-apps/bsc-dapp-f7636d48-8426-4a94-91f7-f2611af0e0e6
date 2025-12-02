import { BellIcon, ChartBarIcon, BoltIcon, CodeBracketIcon } from '@heroicons/react/24/solid';

const features = [
  {
    icon: BellIcon,
    title: 'Automated Event Monitoring',
    description: 'Define specific BSC events and receive real-time alerts via Discord, Telegram, or Webhooks. Never miss critical on-chain activities.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: ChartBarIcon,
    title: 'Contextualized Data Analysis',
    description: 'Transform raw blockchain data into actionable intelligence with AI/ML-powered analysis and predictive insights.',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: BoltIcon,
    title: 'Agent-Assisted Execution',
    description: 'Automate complex on-chain strategies with conditional swaps, rebalancing, and arbitrage opportunities.',
    color: 'from-yellow-500 to-yellow-600',
  },
  {
    icon: CodeBracketIcon,
    title: 'Smart Contract Interface',
    description: 'Auto-generated intuitive interfaces for any BSC smart contract. Interact seamlessly with ABIs.',
    color: 'from-purple-500 to-purple-600',
  },
];

export function FeaturesGrid() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-2xl">
      <div className="text-center mb-xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
        <p className="text-textSecondary text-lg max-w-2xl mx-auto">
          Everything you need to build intelligent, automated BSC applications
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-surface rounded-lg p-8 border border-gray-800 hover:border-gray-700 transition-all duration-150 shadow-card hover:shadow-xl group"
          >
            <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-150`}>
              <feature.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
            <p className="text-textSecondary leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
