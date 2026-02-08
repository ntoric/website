"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
    ShoppingCart,
    Users,
    BrainCircuit,
    Zap,
    GraduationCap,
    LayoutTemplate,
    ArrowRight,
    Server,
    Shield
} from "lucide-react";

const products = [
    {
        id: "commerce",
        title: "NTORIC Commerce",
        description: "A headless, API-first commerce engine built for high-volume transactions. Scales effortlessly to millions of SKUs with sub-millisecond response times.",
        icon: ShoppingCart,
        features: ["Headless Architecture", "Global CDN", "Multi-currency Support"],
        color: "bg-blue-500"
    },
    {
        id: "crm",
        title: "Neural CRM",
        description: "Intelligent customer relationship management that predicts user behavior. Integrates seamlessly with your existing data capabilities.",
        icon: Users,
        features: ["Predictive Analytics", "Automated Workflows", "360° Customer View"],
        color: "bg-emerald-500"
    },
    {
        id: "learning",
        title: "EdScale LMS",
        description: "Enterprise learning management system designed for corporate training and higher education. Interactive, engaging, and measurable.",
        icon: GraduationCap,
        features: ["SCORM Compliant", "Gamification", "Real-time Analytics"],
        color: "bg-purple-500"
    },
    {
        id: "content",
        title: "Fluid CMS",
        description: "A content management system that adapts to your workflow. Structured content delivery for any frontend framework.",
        icon: LayoutTemplate,
        features: ["Visual Editor", "Asset Management", "Role-based Access"],
        color: "bg-orange-500"
    }
];

export default function ProductsPage() {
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
                        Enterprise Platforms for <span className="text-primary">Global Scale</span>
                    </h1>
                    <p className="text-xl text-secondary-foreground mb-10 leading-relaxed">
                        Our suite of products is engineered to handle the complexities of modern digital business.
                        Security, performance, and reliability are baked in at the core.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/contact">
                            <Button size="lg" className="group">
                                Schedule a Demo
                                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                        </Link>
                        <Link href="/technologies">
                            <Button size="lg" variant="outline">
                                View Tech Stack
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* Products Grid */}
            <section className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-colors group relative overflow-hidden"
                        >
                            <div className={`absolute top-0 right-0 w-32 h-32 ${product.color} opacity-5 rounded-bl-full pointer-events-none transition-opacity group-hover:opacity-10`} />

                            <div className="h-12 w-12 rounded-lg bg-secondary flex items-center justify-center mb-6">
                                <product.icon className="h-6 w-6 text-foreground" />
                            </div>

                            <h3 className="font-display font-bold text-2xl mb-3 group-hover:text-primary transition-colors">
                                {product.title}
                            </h3>

                            <p className="text-secondary-foreground mb-6 leading-relaxed">
                                {product.description}
                            </p>

                            <ul className="space-y-2 mb-8">
                                {product.features.map((feature, i) => (
                                    <li key={i} className="flex items-center text-sm text-muted-foreground">
                                        <Shield className="h-4 w-4 mr-2 text-primary" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <Link href="/contact">
                                <Button variant="ghost" className="p-0 hover:bg-transparent hover:text-primary">
                                    Learn more <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Trust Banner using existing section style */}
            {/* <section className="container mx-auto px-6 mt-32 text-center border-t border-border pt-20">
                <h2 className="font-display font-bold text-2xl mb-12 text-muted-foreground">
                    Trusted by forward-thinking engineering teams
                </h2>
                <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {["Acme Corp", "Global Bank", "TechFlow", "DataSystems", "CloudScale"].map((name) => (
                        <div key={name} className="flex items-center gap-2 font-display font-bold text-xl">
                            <Server className="h-5 w-5" />
                            {name}
                        </div>
                    ))}
                </div>
            </section> */}
        </div>
    );
}
