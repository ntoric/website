"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";

export function Logo() {
    const { theme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className="relative h-8 w-32">
                <Image
                    src="/logo-dark.png"
                    alt="NTORIC"
                    fill
                    className="object-contain object-left"
                    priority
                />
            </div>
        );
    }

    const isLight = (theme === "light" || resolvedTheme === "light");

    if (isLight) {
        return (
            <div className="relative h-8 w-32">
                <Image
                    src="/logo-dark.png"
                    alt="NTORIC"
                    fill
                    className="object-contain object-left"
                    priority
                />
            </div>
        );
    }

    return (
        <div className="relative h-8 w-32">
            <Image
                src="/logo-dark.png"
                alt="NTORIC"
                fill
                className="object-contain object-left"
                priority
            />
        </div>
    );
}
