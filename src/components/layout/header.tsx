"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScroll } from "@/hooks/use-scroll";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import Image from "next/image";

import { Logo } from "@/components/ui/logo";


export function Header() {
    const scrolled = useScroll(20);
    const { theme, setTheme } = useTheme();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b border-transparent",
                scrolled
                    ? "bg-background/80 backdrop-blur-md border-border/50 py-3"
                    : "bg-transparent py-5"
            )}
        >
            <div className="container mx-auto px-6 h-full flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 z-50">
                    <Logo />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {[
                        ["Products", "/products"],
                        ["Technologies", "/technologies"],
                        ["About", "/about"],
                        ["Blog", "/blog"],
                    ].map(([label, href]) => (
                        <Link
                            key={label}
                            href={href}
                            className="text-sm font-medium text-secondary-foreground hover:text-primary transition-colors"
                        >
                            {label}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                        className="text-secondary-foreground hover:text-primary"
                        aria-label="Toggle theme"
                    >
                        <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                        <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    </Button>
                    <Link href="/contact">
                        <Button>Book Consultation</Button>
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="flex items-center gap-4 md:hidden">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                        className="text-secondary-foreground hover:text-primary"
                        aria-label="Toggle theme"
                    >
                        <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                        <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Menu"
                    >
                        <Menu className="h-6 w-6" />
                    </Button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 top-[60px] bg-background border-t border-border p-6 md:hidden flex flex-col gap-6 animate-fade-in">
                    <nav className="flex flex-col gap-4">
                        {[
                            ["Products", "/products"],
                            ["Technologies", "/technologies"],
                            ["About", "/about"],
                            ["Blog", "/blog"],
                        ].map(([label, href]) => (
                            <Link
                                key={label}
                                href={href}
                                className="text-lg font-medium text-foreground hover:text-primary py-2 border-b border-border/50"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {label}
                            </Link>
                        ))}
                    </nav>
                    <Link href="/contact" className="w-full">
                        <Button className="w-full mt-4">Book Consultation</Button>
                    </Link>
                </div>
            )}
        </header>
    );
}
