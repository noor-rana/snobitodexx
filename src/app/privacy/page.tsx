import { GlassCard } from "@/components/shared/glass-card";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
        <GlassCard padding="lg">
          <div className="prose prose-sm dark:prose-invert max-w-none space-y-4 text-muted-foreground">
            <p>Your privacy is important to us. This policy outlines how NexusSwap handles your information.</p>
            <h3 className="text-foreground font-semibold">1. Information We Collect</h3>
            <p>We do not collect personal information. Wallet addresses are used only for display purposes and are never stored on our servers.</p>
            <h3 className="text-foreground font-semibold">2. Data Storage</h3>
            <p>Theme preferences are stored locally in your browser. No data is sent to external servers for analytics or tracking.</p>
            <h3 className="text-foreground font-semibold">3. Third-Party Services</h3>
            <p>We use CoinGecko API for price data. Your interactions with their service are subject to their privacy policy.</p>
            <h3 className="text-foreground font-semibold">4. Cookies</h3>
            <p>We do not use tracking cookies. Local storage is used only for preferences like theme selection.</p>
            <h3 className="text-foreground font-semibold">5. Contact</h3>
            <p>For privacy inquiries, contact us at privacy@nexusswap.io.</p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
