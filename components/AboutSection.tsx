"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
    {
        heading: "Fan-Made Concept Game",
        content: "Experience the ultimate tribute to the Stranger Things universe, crafted with passion by fans for fans."
    },
    {
        heading: "Arcade with 1980's vibe",
        content: "Step back in time with pixel-perfect aesthetics and synthwave soundtracks that capture the heart of the 80s."
    },
    {
        heading: "Complete Storyline with curious and fun missions",
        content: "Unravel a brand new mystery in Hawkins, featuring branching paths and engaging side-quests."
    },
    {
        heading: "So why wait?",
        content: "The Upside Down is calling. Your adventure begins now. Are you ready to face the unknown?"
    }
];

export default function AboutSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <section id="about" ref={containerRef} className="relative h-[400vh] bg-[#ECECEC]">
            <div className="sticky top-0 h-screen w-full flex flex-col md:flex-row items-center justify-center px-6 md:px-20 overflow-hidden">

                {/* Content Side (Left) */}
                <div className="w-full md:w-1/2 flex flex-col justify-center h-full z-10 md:pr-10">
                    <motion.h2
                        className="text-4xl md:text-6xl font-bold tracking-tighter mb-12 text-[#111]"
                    >
                        ABOUT THE GAME
                    </motion.h2>

                    <div className="relative h-[200px] md:h-[300px] w-full">
                        {steps.map((step, index) => {
                            // Define scroll ranges for each step
                            const start = index / steps.length;
                            const end = (index + 1) / steps.length;
                            const middle = (start + end) / 2;

                            // Opacity: Fade in before middle, fade out after middle
                            // We use a small overlap for smoothness
                            const opacity = useTransform(
                                scrollYProgress,
                                [start, middle - 0.05, middle + 0.05, end],
                                [0, 1, 1, 0]
                            );

                            // Position: Slide up slightly
                            const y = useTransform(
                                scrollYProgress,
                                [start, end],
                                [20, -20]
                            );

                            return (
                                <motion.div
                                    key={index}
                                    style={{ opacity, y }}
                                    className="absolute inset-0 flex flex-col justify-start"
                                >
                                    <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-red-600 mb-4">
                                        {step.heading}
                                    </h3>
                                    <p className="text-lg md:text-xl text-neutral-600 leading-relaxed max-w-lg">
                                        {step.content}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Video Side (Right) */}
                <div className="w-full md:w-1/2 flex items-center justify-center">
                    <motion.div
                        className="w-full aspect-video relative rounded-lg shadow-2xl overflow-hidden bg-neutral-900"
                    >
                        {/* Dark Gradient Overlay */}
                        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/60 via-transparent to-black/40" />

                        <video
                            src="/content-folder/marketplace-bg.mp4"
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
