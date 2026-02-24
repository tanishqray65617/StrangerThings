"use client";

import { motion } from "framer-motion";

const features = [
    { name: "Start Coins", free: "0", upgraded: "100 (Bonus)" },
    { name: "Gems", free: "0", upgraded: "100" },
    { name: "Characters Unlocked", free: "1", upgraded: "3" },
    { name: "Hero Shards", free: "10", upgraded: "50" },
    { name: "Legendary Slots", free: "0", upgraded: "1" },
    { name: "Special Banner", free: "No", upgraded: "Yes" },
    { name: "Special Guard", free: "No", upgraded: "Yes" },
    { name: "Global Play Access", free: "No", upgraded: "Yes" },
];

export default function StorePass() {
    return (
        <section id="pass" className="py-32 px-6 relative overflow-hidden group bg-transparent">
            {/* Background Overlay - keeping it minimal to let global bg show through */}
            <div className="absolute inset-0 z-0 bg-black/10" />

            <div className="max-w-5xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        className="text-5xl md:text-7xl font-serif text-white uppercase tracking-tighter mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        The <span className="text-red-600">Season</span> Pass
                    </motion.h2>
                    <p className="text-white/40 uppercase tracking-[0.4em] text-[10px] font-bold">Priority Authorization Required</p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 relative">
                    {/* Free Tier */}
                    <motion.div
                        className="bg-neutral-900/40 backdrop-blur-md border border-white/10 p-10 rounded-3xl"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-3xl font-serif font-bold text-white mb-10 uppercase tracking-widest">Standard</h3>
                        <div className="space-y-5">
                            {features.map((f) => (
                                <div key={f.name} className="flex justify-between items-center border-b border-white/5 pb-3">
                                    <span className="text-white/30 text-[10px] uppercase font-bold tracking-widest">{f.name}</span>
                                    <span className="text-white/70 text-sm font-bold">{f.free}</span>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-12 py-5 border border-white/10 text-white/30 uppercase font-black tracking-[0.2em] text-[10px] cursor-not-allowed bg-black/50">
                            Current Access
                        </button>
                    </motion.div>

                    {/* Upgraded Tier */}
                    <motion.div
                        className="relative bg-gradient-to-br from-red-950/60 via-black to-neutral-900/80 backdrop-blur-xl border-2 border-red-600/50 p-10 rounded-3xl shadow-[0_0_80px_rgba(220,38,38,0.15)] group/card"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] rounded-full shadow-[0_0_20px_rgba(220,38,38,0.5)]">
                            Premium
                        </div>
                        <h3 className="text-3xl font-serif font-bold text-white mb-10 uppercase tracking-widest flex justify-between items-center">
                            Elite
                            <span className="text-red-500 text-xs opacity-50 group-hover/card:opacity-100 transition-opacity">Full Access</span>
                        </h3>
                        <div className="space-y-5">
                            {features.map((f) => (
                                <div key={f.name} className="flex justify-between items-center border-b border-white/10 pb-3">
                                    <span className="text-white/50 text-[10px] uppercase font-bold tracking-widest">{f.name}</span>
                                    <span className="text-red-500 text-sm font-bold drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]">{f.upgraded}</span>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-12 py-5 bg-red-600 hover:bg-red-500 text-white uppercase font-black tracking-[0.2em] text-xs transition-all shadow-[0_0_30px_rgba(220,38,38,0.3)] hover:scale-[1.02] active:scale-95">
                            Authorize Pass - ₹499
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
