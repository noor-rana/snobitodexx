import { GlassCard } from "@/components/shared/glass-card";

export default function TermsPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Terms of Service</h1>
        <GlassCard padding="lg">
          <div className="prose prose-sm dark:prose-invert max-w-none space-y-4 text-muted-foreground">
            <p>These Terms of Service govern your use of NexusSwap. By using the platform, you agree to these terms.</p>
            <h3 className="text-foreground font-semibold">1. Use of Service</h3>
            <p>NexusSwap is a decentralized exchange interface. You are responsible for your own actions and transactions on the platform.</p>
            <h3 className="text-foreground font-semibold">2. Risk Disclaimer</h3>
            <p>Cryptocurrency trading involves substantial risk. Past performance is not indicative of future results. You should never invest more than you can afford to lose.</p>
            <h3 className="text-foreground font-semibold">3. No Warranties</h3>
            <p>The platform is provided &ldquo;as is&rdquo; without any warranties, express or implied.</p>
            <h3 className="text-foreground font-semibold">4. Limitation of Liability</h3>
            <p>NexusSwap shall not be liable for any losses, damages, or claims arising from your use of the platform.</p>
            <h3 className="text-foreground font-semibold">5. Changes</h3>
            <p>We reserve the right to modify these terms at any time. Continued use of the platform constitutes acceptance of updated terms.</p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
