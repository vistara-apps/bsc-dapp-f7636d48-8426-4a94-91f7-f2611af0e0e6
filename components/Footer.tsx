export function Footer() {
  return (
    <footer className="bg-surface border-t border-gray-800 mt-2xl">
      <div className="max-w-7xl mx-auto px-6 py-lg">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-textSecondary text-sm">
            © 2024 Intelligent BSC Agent. Powered by B402 gasless payments.
          </div>
          <div className="flex items-center gap-6">
            <a href="https://docs.bnbchain.org" target="_blank" rel="noopener noreferrer" className="text-textSecondary hover:text-primary transition-colors text-sm">
              BSC Docs
            </a>
            <a href="https://bscscan.com" target="_blank" rel="noopener noreferrer" className="text-textSecondary hover:text-primary transition-colors text-sm">
              BSCScan
            </a>
            <a href="https://b402.ai" target="_blank" rel="noopener noreferrer" className="text-textSecondary hover:text-primary transition-colors text-sm">
              B402
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
