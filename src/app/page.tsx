import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { Trust } from "@/components/sections/trust";
import { Capabilities } from "@/components/sections/capabilities";
import { Technologies } from "@/components/sections/technologies";

export const metadata: Metadata = {
  title: "NTORIC | Intelligent Software Engineering",
  description:
    "We engineer platform-grade software for the next decade. Global scale, AI-native, and architecturally driven.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <Trust />
      <Capabilities />
      <Technologies />

      {/* Call to Action Section */}
      <section className="py-24 border-t border-border bg-background">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight mb-6">
            Ready to engineer the future?
          </h2>
          <p className="text-secondary-foreground text-lg mb-8 max-w-2xl mx-auto">
            We partner with ambitious organizations to build software that defines categories.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#"
              className="inline-flex h-12 animate-shimmer items-center justify-center rounded-md border border-slate-800 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-8 font-medium text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
            >
              Schedule Consultation
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
