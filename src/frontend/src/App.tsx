import { Heart } from 'lucide-react';

export default function App() {
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'unknown-app';

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold">Platform Compatibility Notice</h1>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <section className="bg-card border border-border rounded-lg p-8 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 text-destructive">
              ⚠️ Technology Stack Incompatibility
            </h2>
            <p className="text-muted-foreground mb-4">
              The requested India-first fashion ecommerce platform requires technologies that are not compatible with the Internet Computer platform.
            </p>
          </section>

          <section className="bg-card border border-border rounded-lg p-8 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">❌ Incompatible Technologies</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Medusa.js v2 (Node.js-based commerce engine)</li>
              <li>• PostgreSQL database</li>
              <li>• Redis (caching/job queues)</li>
              <li>• Elasticsearch (search engine)</li>
              <li>• Next.js with App Router</li>
              <li>• Docker Compose / Kubernetes</li>
              <li>• Traditional Node.js backend services</li>
              <li>• External payment integrations (Razorpay)</li>
              <li>• Monorepo with multiple Node.js apps</li>
            </ul>
          </section>

          <section className="bg-card border border-border rounded-lg p-8 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">✅ Internet Computer Supports</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Motoko backend (single actor/canister)</li>
              <li>• React + TypeScript frontend</li>
              <li>• On-chain data storage (stable memory)</li>
              <li>• Internet Identity authentication</li>
              <li>• Direct HTTP outcalls (limited)</li>
            </ul>
          </section>

          <section className="bg-card border border-border rounded-lg p-8 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">🔄 Alternative Options</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Option 1: Simplified IC Platform</h4>
                <p className="text-muted-foreground">
                  Build a fashion ecommerce platform using Motoko backend with features like product catalog, shopping cart, order management, user accounts with Internet Identity, and basic search/filtering.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Option 2: Traditional Cloud Platform</h4>
                <p className="text-muted-foreground">
                  Deploy the full Medusa.js v2 stack on AWS, Google Cloud, Azure, or similar platforms that support Node.js, PostgreSQL, Redis, and Elasticsearch.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-muted/50 border border-border rounded-lg p-6">
            <p className="text-sm text-muted-foreground">
              <strong>Note:</strong> The Internet Computer is a blockchain platform with a fundamentally different architecture than traditional cloud infrastructure. It cannot run Node.js applications, connect to external databases, or use Docker containers.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-border bg-card mt-auto">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Built with{' '}
            <Heart className="inline h-4 w-4 text-destructive fill-destructive" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
