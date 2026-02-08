"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal } from "lucide-react";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="mb-6 flex items-center gap-2"
                    >
                        <span className="h-px w-8 bg-primary/60"></span>
                        <span className="text-primary font-medium tracking-wide text-sm uppercase">
                            Global Infrastructure Engineering
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                        className="font-display font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[1.1] mb-8 text-foreground"
                    >
                        Engineering the Future <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-hover">
                            of Intelligent Software.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="text-lg md:text-xl text-secondary-foreground max-w-2xl leading-relaxed mb-10"
                    >
                        We build enterprise-grade AI platforms and scalable systems.
                        Architecture as a competitive advantage. Designed for the next
                        decade of digital intelligence.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Link href="/products">
                            <Button size="lg" className="group">
                                Explore Products
                                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button size="lg" variant="outline" className="group">
                                <Terminal className="mr-2 h-4 w-4 text-primary" />
                                Start a Project
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Decorative architectural lines */}
            <div className="absolute top-0 right-0 w-1/3 h-full border-l border-border/30 hidden lg:block pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-2/3 h-1/3 border-t border-border/30 pointer-events-none" />
        </section>
    );
}
