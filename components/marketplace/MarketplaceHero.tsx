"use client";

import { motion } from "framer-motion";
import GhostCursor from './GhostCursor';

export default function MarketplaceHero() {
    return (
        <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black">
            {/* 1. Rendering Layer - Lowest index */}
            <GhostCursor
                color="#ab2117"
                brightness={3.5}
                edgeIntensity={0}
                trailLength={50}
                inertia={0.6}
                grainIntensity={0.05}
                bloomStrength={0.1}
                bloomRadius={5.5}
                bloomThreshold={0.025}
                fadeDelayMs={1900}
                fadeDurationMs={1400}
                zIndex={0}
                className="pointer-events-none"
            />

            {/* 2. Atmospheric Overlays - Layer 1 (on top of cursor, beneath text) */}
            <div className="absolute inset-0 z-1 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_90%)] opacity-60" />
            </div>

            {/* 3. Text Content - Layer 10 (topmost) */}
            <div className="relative z-10 text-center px-6 pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-red-600 font-heading font-bold tracking-[0.4em] uppercase mb-4 block text-sm">
                        Starcourt Mall • Terminal
                    </span>
                    <motion.h1
                        className="text-6xl md:text-9xl font-bold text-white tracking-tighter uppercase mb-6 drop-shadow-[0_0_30px_rgba(255,0,0,0.3)] relative"
                        animate={{
                            x: [0, -2, 2, -1, 1, 0],
                            filter: [
                                "hue-rotate(0deg)",
                                "hue-rotate(90deg)",
                                "hue-rotate(-90deg)",
                                "hue-rotate(0deg)"
                            ]
                        }}
                        transition={{
                            duration: 0.2,
                            repeat: Infinity,
                            repeatType: "mirror",
                            repeatDelay: 3
                        }}
                    >
                        The <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 text-glow">Market</span>
                    </motion.h1>
                    <div className="w-32 h-1 bg-red-600 mx-auto mb-8" />
                    <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto font-medium leading-relaxed">
                        Secure the gear you need to survive the Mind Flayer.
                        Rare collectibles, iconic threads, and Hawkins-exclusive artifacts.
                    </p>
                </motion.div>
            </div>


            {/* CRT Scanline Effect */}
            <div className="absolute inset-0 pointer-events-none z-20 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
        </section>
    );
}
