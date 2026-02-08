"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface FluidBackgroundProps {
    className?: string;
}

export function FluidBackground({ className }: FluidBackgroundProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let time = 0;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener("resize", resize);
        resize();

        const render = () => {
            time += 0.002; // Slow organic movement
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Gradient 1: Deep Teal
            const gradient1 = ctx.createRadialGradient(
                canvas.width * 0.2 + Math.sin(time) * 100,
                canvas.height * 0.3 + Math.cos(time) * 100,
                0,
                canvas.width * 0.5 + Math.sin(time) * 200,
                canvas.height * 0.5 + Math.cos(time) * 200,
                canvas.width * 0.8
            );

            // Use CSS variables if possible, but canvas needs explicit colors
            // Primary: #1F6F78 (Light) / #5FD1C2 (Dark)
            // We'll use a semi-transparent version to overlay on background
            gradient1.addColorStop(0, "rgba(31, 111, 120, 0.15)"); // Primary low opacity
            gradient1.addColorStop(1, "rgba(31, 111, 120, 0)");

            ctx.fillStyle = gradient1;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Gradient 2: Secondary / Accent
            const gradient2 = ctx.createRadialGradient(
                canvas.width * 0.8 - Math.cos(time * 0.8) * 150,
                canvas.height * 0.7 - Math.sin(time * 0.8) * 150,
                0,
                canvas.width * 0.6,
                canvas.height * 0.6,
                canvas.width * 0.7
            );

            gradient2.addColorStop(0, "rgba(95, 209, 194, 0.08)"); // Dark text/accent color low opacity
            gradient2.addColorStop(1, "rgba(95, 209, 194, 0)");

            ctx.fillStyle = gradient2;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className={cn("fixed inset-0 pointer-events-none z-[-1]", className)}
            aria-hidden="true"
        />
    );
}
