"use client";

import { motion } from "framer-motion";

export default function LoreSection() {
    return (
        <section className="py-24 bg-neutral-950 px-6 md:px-20 relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-900/10 blur-[150px] rounded-full -mr-40 -mt-40 pointer-events-none" />

            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                <div className="flex-1">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-heading font-bold text-white uppercase tracking-tighter mb-8">
                            The <span className="text-red-600">Upside Down</span>
                        </h2>
                        <p className="text-gray-300 text-lg leading-relaxed mb-6 font-light">
                            An alternate dimension existing in parallel to the human world. Most of its environment is identical to the human world, but it is a cold, dark place where no life exists except for predatory monsters.
                        </p>
                        <p className="text-gray-400 text-sm leading-relaxed mb-10 tracking-wide">
                            The atmosphere is thick with floating spores and decay-like membranes covering every surface. Root-like vines, part of a massive hive mind, connect all entities within this realm, controlled by the mysterious "Mind Flayer."
                        </p>

                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <h4 className="text-red-600 font-bold text-[10px] uppercase tracking-[0.2em] mb-2">Origins</h4>
                                <p className="text-gray-500 text-xs">First discovered in 1983 after a telepathic contact at Hawkins Lab.</p>
                            </div>
                            <div>
                                <h4 className="text-red-600 font-bold text-[10px] uppercase tracking-[0.2em] mb-2">Threat Level</h4>
                                <p className="text-gray-500 text-xs">Extinction-level biological hazard and psychological trauma.</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="flex-1 relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
                    >
                        <img
                            src="/content-folder/part2.png"
                            alt="The Upside Down"
                            className="w-full h-auto"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </motion.div>

                    {/* Floating Element */}
                    <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-red-600/20 rounded-full blur-3xl z-0" />
                </div>
            </div>
        </section>
    );
}
