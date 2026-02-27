"use client";

import { motion } from "framer-motion";

interface Product {
    id: string;
    name: string;
    price: number;
    image: string;
    rarity: string;
}

interface ProductCategorySectionProps {
    title: string;
    products: any[];
    columns?: number;
    id?: string;
}

export default function ProductCategorySection({ title, products, columns = 4, id }: ProductCategorySectionProps) {
    return (
        <section id={id} className="py-24 px-6 bg-transparent relative">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-8 mb-16 px-4">
                    <h2 className="text-3xl md:text-5xl font-serif text-white uppercase tracking-tighter drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]">{title}</h2>
                    <div className="h-px flex-1 bg-gradient-to-r from-red-600/50 to-transparent" />
                    <span className="text-white/30 text-[10px] font-bold uppercase tracking-[0.5em]">{products.length} AUTHORIZED ITEMS</span>
                </div>

                <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-${columns} gap-8`}>
                    {products.map((p) => (
                        <motion.div
                            key={p.id}
                            className="bg-neutral-900 border border-white/5 p-4 rounded-lg group hover:bg-neutral-800 transition-colors cursor-pointer"
                            whileHover={{ y: -5 }}
                        >
                            <div className="aspect-square bg-black rounded-md overflow-hidden mb-4 relative">
                                <img src={p.image} alt={p.name} className="w-full h-full object-contain opacity-60 group-hover:opacity-100 transition-all duration-500" />
                                <div className="absolute top-2 right-2 px-2 py-0.5 border border-white/20 rounded text-[8px] font-bold uppercase text-white/50 bg-black/40">
                                    {p.rarity}
                                </div>
                            </div>
                            <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-tighter truncate">{p.name}</h3>
                            <div className="flex justify-between items-center">
                                <span className="text-red-500 font-bold text-xs uppercase tracking-widest flex items-center gap-1">
                                    <img src="/content-folder/gem.png" alt="Gems" className="w-7 h-7 object-contain" /> {p.price}
                                </span>
                                <button className="text-[9px] font-black text-white/40 hover:text-white uppercase tracking-widest">Details</button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
