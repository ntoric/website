import Link from "next/link";
import { Logo } from "@/components/ui/logo";

export function Footer() {
    return (
        <footer className="bg-background border-t border-border py-12 md:py-16">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="space-y-4">
                    <Link href="/" className="flex items-center gap-2">
                        <Logo />
                    </Link>
                    <p className="text-sm text-secondary-foreground leading-relaxed max-w-xs">
                        We engineer intelligent digital infrastructure for the next decade.
                        Building software that scales with ambition.
                    </p>
                </div>

                <div>
                    <h4 className="font-display font-semibold text-foreground mb-4">Platform</h4>
                    <ul className="space-y-2 text-sm text-secondary-foreground">
                        <li><Link href="#" className="hover:text-primary transition-colors">Commerce Engine</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">Neural CRM</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">AutomateX</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">Insight AI</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-display font-semibold text-foreground mb-4">Company</h4>
                    <ul className="space-y-2 text-sm text-secondary-foreground">
                        <li><Link href="#" className="hover:text-primary transition-colors">About</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">Blog</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-display font-semibold text-foreground mb-4">Legal</h4>
                    <ul className="space-y-2 text-sm text-secondary-foreground">
                        <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">Security</Link></li>
                    </ul>
                </div>
            </div>
            <div className="container mx-auto px-6 mt-12 pt-8 border-t border-border/50 text-center md:text-left">
                <p className="text-xs text-secondary-foreground">
                    © {new Date().getFullYear()} <a href="https://ntoric.com" className="hover:text-primary transition-colors">ntoric.com</a> All rights reserved.
                </p>
            </div>
        </footer>
    );
}
