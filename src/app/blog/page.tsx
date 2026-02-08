import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function BlogPage() {
    return (
        <div className="container mx-auto px-6 py-32 text-center">
            <h1 className="font-display font-bold text-4xl mb-6">Engineering Blog</h1>
            <p className="text-secondary-foreground text-lg mb-8 max-w-2xl mx-auto">
                Insights on architecture, scaling, and AI integration.
            </p>
            <Link href="/">
                <Button>Back to Home</Button>
            </Link>
        </div>
    );
}
