"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function VecnasFandom() {
    return (
        <section id="fandom" className="relative w-full h-[60vh] bg-neutral-950 overflow-hidden flex flex-col md:flex-row">
            {/* Section Label */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 z-40 w-full text-center">
                <motion.h2
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-white text-sm md:text-lg tracking-[1.2em] uppercase font-heading font-bold"
                >
                    Vecna's Fandom
                </motion.h2>
            </div>

            {/* Left Side: Meet the Party */}
            <div className="relative flex-1 group overflow-hidden border-r border-white/5">
                <img
                    src="/content-folder/part1.png"
                    alt="The Party"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-500" />

                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 z-10 text-center">
                    <h3 className="text-xl md:text-3xl font-heading font-bold text-white tracking-widest mb-2 uppercase">
                        Meet the <span className="text-red-600">Party</span>
                    </h3>
                    <div className="w-8 h-0.5 bg-red-600 mb-6" />
                    <p className="text-gray-400 text-xs tracking-wide max-w-xs opacity-0 group-hover:opacity-100 transition-opacity duration-500 mb-8">
                        Explore the stories and special abilities of the crew.
                    </p>
                    <Link href="/fandom#crew" target="_blank">
                        <motion.button
                            whileHover={{ backgroundColor: "#ffffff", color: "#000000", scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="border border-white bg-transparent text-white px-6 py-2 rounded-none text-[10px] font-heading font-bold tracking-[0.2em] transition-colors uppercase"
                        >
                            The Crew
                        </motion.button>
                    </Link>
                </div>
            </div>

            {/* Right Side: The Storyline */}
            <div className="relative flex-1 group overflow-hidden">
                <img
                    src="/content-folder/part2.png"
                    alt="The Storyline"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-500" />

                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 z-10 text-center">
                    <h3 className="text-xl md:text-3xl font-heading font-bold text-white tracking-widest mb-2 uppercase">
                        The <span className="text-red-600">Storyline</span>
                    </h3>
                    <div className="w-8 h-0.5 bg-red-600 mb-6" />
                    <p className="text-gray-400 text-xs tracking-wide max-w-xs opacity-0 group-hover:opacity-100 transition-opacity duration-500 mb-8">
                        Unravel the mysteries of the Upside Down.
                    </p>
                    <Link href="/fandom#storyline" target="_blank">
                        <motion.button
                            whileHover={{ backgroundColor: "#ffffff", color: "#000000", scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="border border-white bg-transparent text-white px-8 py-2 rounded-none text-[10px] font-heading font-bold tracking-[0.2em] transition-colors uppercase"
                        >
                            Storyline
                        </motion.button>
                    </Link>
                </div>
            </div>

            {/* Divider Shadow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-full bg-gradient-to-r from-black/20 via-transparent to-black/20 pointer-events-none z-20 hidden md:block" />
        </section>
    );
}
