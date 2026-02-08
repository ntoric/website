"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
    Users,
    Target,
    Globe,
    Award,
    ArrowRight
} from "lucide-react";

const values = [
    {
        icon: Target,
        title: "Precision Engineering",
        description: "We believe in code that performs. Every line is optimized for speed, security, and scalability. Good enough is never enough."
    },
    {
        icon: Globe,
        title: "Global Mindset",
        description: "Building for a borderless world. Our platforms are designed to serve millions of users across diverse geographies and cultures."
    },
    {
        icon: Users,
        title: "User-Centric Design",
        description: "Technology should feel invisible. We obsess over the user journey, ensuring every interaction feels intuitive and intelligent."
    },
    {
        icon: Award,
        title: "Ethical AI",
        description: "We deploy artificial intelligence responsibly, prioritizing transparency, data privacy, and human-aligned outcomes."
    }
];

export default function AboutPage() {
    return (
        <div className="min-h-screen pt-24 pb-20 bg-background">
            {/* Hero Section */}
            <section className="container mx-auto px-6 mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-4xl mx-auto"
                >
                    <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-6">
                        Architecting the <span className="text-primary">Unknown</span>
                    </h1>
                    <p className="text-xl text-secondary-foreground mb-10 leading-relaxed">
                        NTORIC is an elite engineering collective dedicated to building the digital infrastructure of tomorrow. We partner with visionaries to turn complex problems into elegant software solutions.
                    </p>
                </motion.div>
            </section>

            {/* Mission Statement */}
            <section className="container mx-auto px-6 mb-24">
                <div className="bg-card border border-border p-8 md:p-12 rounded-3xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="flex-1">
                            <h2 className="font-display font-bold text-3xl mb-6">Our Mission</h2>
                            <p className="text-lg text-secondary-foreground leading-relaxed mb-6">
                                To empower the world's most ambitious organizations with software that is not just functional, but transformative. We exist to bridge the gap between human potential and artificial intelligence.
                            </p>
                            <p className="text-lg text-secondary-foreground leading-relaxed">
                                We don't just write code; we cultivate ecosystems where businesses can thrive, scale, and innovate at the speed of thought.
                            </p>
                        </div>
                        <div className="flex-1 w-full relative h-[300px] md:h-[400px] bg-secondary/50 rounded-2xl overflow-hidden flex items-center justify-center">
                            {/* Conceptual visual - replacing standard stock photo */}
                            <div className="grid grid-cols-3 gap-4 rotate-12 opacity-50">
                                {[...Array(9)].map((_, i) => (
                                    <div key={i} className="w-24 h-24 bg-gradient-to-br from-primary/20 to-transparent rounded-xl backdrop-blur-sm border border-primary/10" />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Grid */}
            <section className="container mx-auto px-6 mb-24">
                <div className="text-center mb-16">
                    <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">Our DNA</h2>
                    <p className="text-secondary-foreground">The principles that guide every decision we make.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {values.map((val, index) => (
                        <motion.div
                            key={val.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-card/50 p-8 rounded-2xl border border-border hover:bg-card transition-colors"
                        >
                            <val.icon className="h-10 w-10 text-primary mb-6" />
                            <h3 className="font-display font-bold text-xl mb-3">{val.title}</h3>
                            <p className="text-secondary-foreground leading-relaxed">
                                {val.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-6 text-center">
                <h2 className="font-display font-bold text-3xl md:text-4xl mb-6">
                    Join the Movement
                </h2>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/contact">
                        <Button size="lg" className="group">
                            Work with Us
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
