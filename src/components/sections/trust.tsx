"use client";

import { motion } from "framer-motion";
import { Database, Server, Cpu, Globe, Lock, Layers } from "lucide-react";

const trustedFeatures = [
    {
        icon: Database,
        title: "Data Sovereignty",
        desc: "Enterprise-grade compliance globally.",
    },
    {
        icon: Server,
        title: "Edge Infrastructure",
        desc: "Distributed systems <10ms latency.",
    },
    {
        icon: Globe,
        title: "Global Mesh",
        desc: "Multi-region active-active deployment.",
    },
    {
        icon: Lock,
        title: "Zero Trust",
        desc: "Security baked into every layer.",
    },
];

export function Trust() {
    return (
        <section className="py-20 border-y border-border/50 bg-background/50 backdrop-blur-sm">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                    {trustedFeatures.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="flex flex-col items-start space-y-3 group"
                        >
                            <div className="p-3 rounded-lg bg-primary/5 border border-primary/10 group-hover:bg-primary/10 transition-colors">
                                <feature.icon className="h-6 w-6 text-primary" />
                            </div>
                            <h3 className="font-display font-semibold text-lg text-foreground">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-secondary-foreground leading-relaxed">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
