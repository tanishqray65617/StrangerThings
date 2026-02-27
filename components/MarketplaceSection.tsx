"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

import Link from "next/link";

const backgroundImages = [
    "/content-folder/mark1.jpg",
    "/content-folder/mark2.jpg",
    "/content-folder/mark3.jpg"
];

export default function MarketplaceSection() {
    const [currentIdx, setCurrentIdx] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIdx((prev) => (prev + 1) % backgroundImages.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="marketplace" className="h-screen bg-black text-white flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">

            {/* Background Slideshow */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIdx}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.4 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1, ease: "easeInOut" }}
                        className="absolute inset-0"
                    >
                        <img
                            src={backgroundImages[currentIdx]}
                            alt=""
                            className="w-full h-full object-cover mix-blend-screen"
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Blending Gradients & Vignette */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_90%)] opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/20 via-transparent to-transparent opacity-60" />
            </div>

            <div className="z-10 max-w-4xl mx-auto">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-red-500 font-heading font-bold tracking-widest uppercase mb-4 block"
                >
                    Beta Edition
                </motion.span>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-8xl font-bold tracking-tighter mb-8"
                >
                    ENTER THE MARKETPLACE
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-xl md:text-2xl text-white/60 mb-12 max-w-2xl mx-auto"
                >
                    Exclusive skins, retro avatars, and rare collectibles await.
                    Suit up before you face the Vecna.
                </motion.p>

                <Link href="/marketplace" target="_blank">
                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05, backgroundColor: "#ffffff", color: "#000000" }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        viewport={{ once: true }}
                        className="border-2 border-white bg-transparent text-white px-10 py-5 rounded-none text-lg font-bold tracking-widest transition-colors uppercase"
                    >
                        BROWSE COLLECTION
                    </motion.button>
                </Link>
            </div>
        </section>
    );
}
