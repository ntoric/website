"use client";

import { motion } from "framer-motion";
import {
    ShoppingCart,
    Users,
    BrainCircuit,
    Zap,
    GraduationCap,
    LayoutTemplate
} from "lucide-react";
import { cn } from "@/lib/utils";

const capabilities = [
    {
        icon: LayoutTemplate,
        title: "Brand Platforms",
        desc: "Immersive digital experiences that narrate your vision.",
        gradient: "from-blue-500/20 to-cyan-500/20",
    },
    {
        icon: ShoppingCart,
        title: "Commerce Engine",
        desc: "High-performance headless commerce architectures.",
        gradient: "from-emerald-500/20 to-teal-500/20",
    },
    {
        icon: Users,
        title: "CRM Architectures",
        desc: "Scalable customer data platforms and relationship systems.",
        gradient: "from-orange-500/20 to-amber-500/20",
    },
    {
        icon: GraduationCap,
        title: "Learning Platforms",
        desc: "Interactive LMS solutions for enterprise education.",
        gradient: "from-purple-500/20 to-pink-500/20",
    },
    {
        icon: BrainCircuit,
        title: "AI Applications",
        desc: "LLM integration and intelligent workflow agents.",
        gradient: "from-indigo-500/20 to-violet-500/20",
    },
    {
        icon: Zap,
        title: "Automation Engines",
        desc: "Background processing and distributed task queues.",
        gradient: "from-rose-500/20 to-red-500/20",
    },
];

export function Capabilities() {
    return (
        <section className="py-24 bg-background relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="mb-16">
                    <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
                        Platform Capabilities
                    </h2>
                    <p className="text-secondary-foreground max-w-2xl text-lg">
                        We engineer specialized solutions across six core domains. Each platform is built for scale, security, and performance.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {capabilities.map((cap, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="group relative p-8 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
                        >
                            <div
                                className={cn(
                                    "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br pointer-events-none",
                                    cap.gradient
                                )}
                            />

                            <div className="relative z-10">
                                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <cap.icon className="h-6 w-6 text-primary group-hover:text-primary-hover" />
                                </div>

                                <h3 className="font-display font-bold text-xl text-foreground mb-3 group-hover:text-primary transition-colors">
                                    {cap.title}
                                </h3>

                                <p className="text-secondary-foreground leading-relaxed">
                                    {cap.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
