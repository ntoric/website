"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const technologies = [
    {
        category: "Backend",
        techs: ["Go", "Python", "Node.js", "PostgreSQL", "Redis", "Kafka"],
    },
    {
        category: "Frontend",
        techs: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js"],
    },
    {
        category: "Infrastructure",
        techs: ["AWS", "Docker", "Kubernetes", "Terraform", "Cloudflare"],
    },
    {
        category: "AI & Data",
        techs: ["PyTorch", "LangChain", "Vector DBs", "OpenAI API", "Hugging Face"],
    },
];

export function Technologies() {
    return (
        <section className="py-24 bg-secondary/30 relative">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <div>
                        <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6">
                            Our Technology Stack
                        </h2>
                        <p className="text-secondary-foreground text-lg leading-relaxed mb-8">
                            We choose battle-tested technologies that ensure long-term stability
                            while enabling cutting-edge performance. Our stack is distinctively modern, type-safe, and cloud-native.
                        </p>

                        <div className="space-y-8">
                            {technologies.map((group, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                                >
                                    <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
                                        {group.category}
                                    </h3>
                                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                                        {group.techs.map((tech) => (
                                            <span key={tech} className="text-foreground font-medium flex items-center gap-2">
                                                <CheckCircle2 className="h-4 w-4 text-primary/60" />
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-card border border-border hidden lg:block">
                        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5 p-8 font-mono text-sm text-secondary-foreground">
                            <div className="flex gap-2 mb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                            </div>
                            <div className="space-y-2 opacity-70">
                                <p><span className="text-purple-400">interface</span> <span className="text-yellow-400">SystemConfig</span> {"{"}</p>
                                <p className="pl-4">infrastructure: <span className="text-green-400">"cloud-native"</span>;</p>
                                <p className="pl-4">scaling: <span className="text-blue-400">"auto"</span>;</p>
                                <p className="pl-4">security: <span className="text-blue-400">"zero-trust"</span>;</p>
                                <p className="pl-4">regions: <span className="text-orange-400">["us-east", "eu-west", "apac"]</span>;</p>
                                <p>{"}"}</p>
                                <br />
                                <p><span className="text-purple-400">class</span> <span className="text-yellow-400">Architecture</span> <span className="text-purple-400">implements</span> SystemConfig {"{"}</p>
                                <p className="pl-4"><span className="text-gray-500">// Optimized for global performance</span></p>
                                <p className="pl-4"><span className="text-purple-400">constructor</span>() {"{"}</p>
                                <p className="pl-8"><span className="text-blue-400">this</span>.initAIModule();</p>
                                <p className="pl-8"><span className="text-blue-400">this</span>.connectEdgeNetwork();</p>
                                <p className="pl-4">{"}"}</p>
                                <p>{"}"}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
