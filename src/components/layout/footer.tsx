import Link from "next/link";
import { Twitter, MessageCircle, Github, FileText, Mail, Globe, ChevronRight, Heart } from "lucide-react";
import { APP_NAME, SOCIAL_LINKS } from "@/lib/constants";

const footerLinks = {
  Protocol: [
    { label: "Swap", href: "/swap" },
    { label: "Liquidity", href: "/liquidity" },
    { label: "Farms", href: "/farms" },
    { label: "Staking", href: "/staking" },
    { label: "Analytics", href: "/analytics" },
  ],
  Resources: [
    { label: "Documentation", href: SOCIAL_LINKS.docs, external: true },
    { label: "GitHub", href: SOCIAL_LINKS.github, external: true },
    { label: "Token Explorer", href: "/tokens" },
    { label: "Portfolio", href: "/portfolio" },
  ],
  Support: [
    { label: "Terms of Service", href: "/terms", external: false },
    { label: "Privacy Policy", href: "/privacy", external: false },
    { label: "Contact", href: "mailto:hello@nexusswap.io", external: true },
    { label: "FAQ", href: SOCIAL_LINKS.docs + "/faq", external: true },
  ],
};

export function Footer() {
  return (
    <footer className="relative border-t border-border/40 bg-background/50 backdrop-blur-sm">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">N</span>
              </div>
              <span className="text-xl font-bold gradient-text">{APP_NAME}</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs mb-6 leading-relaxed">
              Next-generation decentralized exchange. Trade, earn, and build
              with lightning-fast swaps and deep liquidity across multiple chains.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-xl bg-accent/50 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all duration-200 group"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href={SOCIAL_LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-xl bg-accent/50 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all duration-200 group"
                aria-label="Telegram"
              >
                <MessageCircle className="h-4 w-4 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href={SOCIAL_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-xl bg-accent/50 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all duration-200 group"
                aria-label="Discord"
              >
                <MessageCircle className="h-4 w-4 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-xl bg-accent/50 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all duration-200 group"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href={SOCIAL_LINKS.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-xl bg-accent/50 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all duration-200 group"
                aria-label="Medium"
              >
                <FileText className="h-4 w-4 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-sm mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 group"
                      >
                        {link.label}
                        <ChevronRight className="h-3 w-3 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 group"
                      >
                        {link.label}
                        <ChevronRight className="h-3 w-3 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Built with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> for the decentralized future
          </p>
        </div>
      </div>
    </footer>
  );
}
