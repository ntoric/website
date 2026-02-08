"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const { name, email, subject, message } = formData;

        // Construct email body
        const body = `Name: ${name}
Email: ${email}

Message:
${message}`;

        // Construct mailto link
        const mailtoLink = `mailto:ntoric.com@gmail.com?subject=${encodeURIComponent(
            subject || "New Inquiry from Website"
        )}&body=${encodeURIComponent(body)}`;

        // Open email client
        window.location.href = mailtoLink;
        setSubmitted(true);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    return (
        <div className="min-h-screen pt-24 pb-12 flex flex-col items-center justify-center bg-background">
            <div className="container mx-auto px-6 max-w-2xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h1 className="font-display font-bold text-4xl md:text-5xl mb-6">
                        Start a Project
                    </h1>
                    <p className="text-secondary-foreground text-lg">
                        Ready to engineer the future? Tell us about your vision.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="bg-card border border-border/50 rounded-xl p-8 shadow-sm backdrop-blur-sm"
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Name</Label>
                                <Input
                                    id="name"
                                    name="name"
                                    placeholder="John Doe"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="john@company.com"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="subject">Subject</Label>
                            <Input
                                id="subject"
                                name="subject"
                                placeholder="Project Inquiry"
                                required
                                value={formData.subject}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="message">Message</Label>
                            <Textarea
                                id="message"
                                name="message"
                                placeholder="Tell us about your project requirements..."
                                className="min-h-[150px]"
                                required
                                value={formData.message}
                                onChange={handleChange}
                            />
                        </div>

                        <Button type="submit" size="lg" className="w-full group">
                            {submitted ? (
                                <>
                                    <CheckCircle2 className="mr-2 h-4 w-4" />
                                    Opening Email Client...
                                </>
                            ) : (
                                <>
                                    <Send className="mr-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    Send Message
                                </>
                            )}
                        </Button>
                    </form>

                    {submitted && (
                        <p className="mt-4 text-center text-sm text-muted-foreground animate-fade-in">
                            If your email client didn't open, please email us directly at{" "}
                            <a href="mailto:ntoric.com@gmail.com" className="text-primary hover:underline">
                                ntoric.com@gmail.com
                            </a>
                        </p>
                    )}
                </motion.div>
            </div>
        </div>
    );
}
