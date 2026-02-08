"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
    Database,
    Server,
    Layout,
    Cpu,
    ShieldCheck,
    Cloud,
    Code2,
    GitBranch,
    ArrowRight
} from "lucide-react";

const techStack = [
    {
        category: "Frontend Architecture",
        icon: Layout,
        description: "Pixel-perfect, responsive interfaces built for speed and accessibility.",
        technologies: ["React / Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion", "Radix UI"]
    },
    {
        category: "Backend Services",
        icon: Server,
        description: "Robust, scalable microservices handling millions of requests with ease.",
        technologies: ["Node.js", "Go", "GraphQL", "gRPC", "Edge Functions"]
    },
    {
        category: "Data Infrastructure",
        icon: Database,
        description: "Secure, distributed data storage optimized for complex queries.",
        technologies: ["PostgreSQL", "Redis", "Elasticsearch", "ClickHouse", "Prisma"]
    },
    {
        category: "Artificial Intelligence",
        icon: Cpu,
        description: "Integrating cutting-edge LLMs and predictive models into core workflows.",
        technologies: ["OpenAI API", "HuggingFace", "LangChain", "Vector Databases", "TensorFlow"]
    },
    {
        category: "DevOps & Cloud",
        icon: Cloud,
        description: "Automated CI/CD pipelines and serverless deployment strategies.",
        technologies: ["AWS / Vercel", "Docker", "Kubernetes", "Terraform", "GitHub Actions"]
    },
    {
        category: "Security & Compliance",
        icon: ShieldCheck,
        description: "Enterprise-grade security standards baked into every layer.",
        technologies: ["OAuth 2.0 / OIDC", "SOC 2 Compliance", "GDPR Ready", "End-to-End Encryption"]
    }
];

export default function TechnologiesPage() {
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
                    {/* <div className="flex items-center justify-center gap-2 mb-6">
                        <Code2 className="h-8 w-8 text-primary" />
                    </div> */}
                    <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-6">
                        Built on <span className="text-primary">Modern Foundation</span>
                    </h1>
                    <p className="text-xl text-secondary-foreground mb-10 leading-relaxed">
                        We don't just use tools; we engineer ecosystems. Our technology stack is curated for maximum performance, scalability, and developer experience.
                    </p>
                </motion.div>
            </section>

            {/* Tech Stack Grid */}
            <section className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {techStack.map((stack, index) => (
                        <motion.div
                            key={stack.category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 group"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <stack.icon className="h-6 w-6 text-primary" />
                                </div>
                                <h3 className="font-display font-bold text-xl text-foreground">
                                    {stack.category}
                                </h3>
                            </div>

                            <p className="text-secondary-foreground mb-6 text-sm leading-relaxed">
                                {stack.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {stack.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium border border-border/50"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-6 mt-32">
                <div className="bg-primary/5 border border-primary/20 rounded-3xl p-12 text-center">
                    <GitBranch className="h-12 w-12 text-primary mx-auto mb-6" />
                    <h2 className="font-display font-bold text-3xl md:text-4xl mb-6">
                        Ready to Build?
                    </h2>
                    <p className="text-lg text-secondary-foreground max-w-2xl mx-auto mb-8">
                        Leverage our engineering expertise to accelerate your roadmap.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="group">
                            Start a Project
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
