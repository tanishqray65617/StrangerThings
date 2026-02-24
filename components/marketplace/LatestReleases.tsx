"use client";

import { motion } from "framer-motion";

const latestItems = [
    {
        id: "l1",
        name: "Shadow Blade",
        type: "Weapon",
        price: 450,
        originalPrice: 900,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1599824419020-3b8c63afa652?q=80&w=1000&auto=format&fit=crop",
        rarity: "Legendary"
    },
    {
        id: "l2",
        name: "Punk Eleven",
        type: "Skin",
        price: 250,
        originalPrice: 500,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop",
        rarity: "Epic"
    },
    {
        id: "l3",
        name: "The Robot",
        type: "Emote",
        price: 150,
        originalPrice: 300,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1546776310-eef45dd6d63c?q=80&w=1000&auto=format&fit=crop",
        rarity: "Rare"
    }
];

export default function LatestReleases() {
    return (
        <section id="releases" className="py-32 px-6 relative overflow-hidden group bg-transparent">
            {/* Subtle Vignette */}
            <div className="absolute inset-0 z-0 bg-black/10" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="mb-20 text-center md:text-left">
                    <motion.h2
                        className="text-5xl md:text-7xl font-serif text-white uppercase tracking-tighter mb-4"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        New <span className="text-red-700">Releases</span>
                    </motion.h2>
                    <p className="text-red-600 uppercase tracking-[0.5em] text-[10px] font-black animate-pulse bg-red-600/10 inline-block px-4 py-1 rounded-full border border-red-600/20">
                        Priority Authorization: Active
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    {latestItems.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            className="bg-neutral-900 border border-white/5 rounded-xl overflow-hidden group hover:border-red-600/50 transition-colors"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className="aspect-[4/5] relative">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover brightness-75 group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 text-[10px] font-black uppercase tracking-widest">
                                    {item.discount}
                                </div>

                                <div className="absolute bottom-6 left-6">
                                    <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest mb-1">{item.type}</p>
                                    <h3 className="text-2xl font-black text-white uppercase">{item.name}</h3>
                                </div>
                            </div>
                            <div className="p-6 flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <img src="/content-folder/gem.png" alt="Gems" className="w-10 h-10 object-contain" />
                                    <span className="text-white font-black text-xl">{item.price}</span>
                                    <span className="text-white/30 text-sm line-through ml-2">{item.originalPrice}</span>
                                </div>
                                <button className="bg-white text-black px-4 py-2 text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors">
                                    Claim
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
