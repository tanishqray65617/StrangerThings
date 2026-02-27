"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMusic } from "@/context/MusicContext";

export default function MusicToggle() {
    const { isPlaying, toggleMusic } = useMusic();

    return (
        <div className="flex items-center">
            <motion.button
                onClick={toggleMusic}
                className="relative w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group overflow-hidden hover:border-red-600/50 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label={isPlaying ? "Mute Music" : "Play Music"}
            >
                {/* Visualizer Bars */}
                <div className="flex items-center justify-center gap-[2px] relative z-10 w-4 h-4">
                    {[1, 2, 3].map((i) => (
                        <motion.div
                            key={i}
                            className="w-[2px] bg-red-600"
                            animate={isPlaying ? {
                                height: [3, 10, 5, 12, 3][(i - 1) % 5]
                            } : {
                                height: 3
                            }}
                            transition={{
                                duration: 0.8,
                                repeat: Infinity,
                                delay: i * 0.1,
                                ease: "easeInOut"
                            }}
                        />
                    ))}
                </div>

                {/* Mute Slash */}
                <AnimatePresence>
                    {!isPlaying && (
                        <motion.div
                            className="absolute inset-0 flex items-center justify-center z-20"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <div className="w-6 h-[1px] bg-red-600/80 rotate-45 rounded-full" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>
        </div>
    );
}
