"use client";

import { motion } from "framer-motion";

export default function FandomHero() {
    return (
        <section className="relative h-[80vh] w-full flex flex-col items-center justify-center text-center px-6 overflow-hidden">
            {/* Background Video */}
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                    src="/content-folder/marketplace-bg.mp4"
                />
                {/* Dark Gradient Overlay - Darkening towards bottom */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black pointer-events-none" />
            </div>

            <div className="relative z-10">
                <motion.span
                    initial={{ opacity: 0, letterSpacing: "0.2em" }}
                    animate={{ opacity: 1, letterSpacing: "1em" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="text-red-600 text-[10px] md:text-sm font-bold uppercase mb-4 block"
                >
                    The Hawkins Archives
                </motion.span>
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="text-5xl md:text-8xl font-heading font-bold text-white tracking-tighter uppercase mb-6"
                >
                    ENTER THE <span className="text-red-600">VOID</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="text-gray-400 text-xs md:text-sm tracking-[0.2em] uppercase max-w-2xl mx-auto leading-loose"
                >
                    A comprehensive guide to the survivors, the monsters, and the mysteries of the Upside Down.
                </motion.p>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
            >
                <div className="w-px h-16 bg-gradient-to-b from-red-600 to-transparent animate-pulse" />
            </motion.div>
        </section>
    );
}
