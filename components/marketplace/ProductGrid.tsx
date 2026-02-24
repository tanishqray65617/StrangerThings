"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const products = [
    {
        id: 1,
        name: "Hellfire Club Shirt",
        category: "Clothing",
        price: "$29.99",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop", // Placeholder
        description: "Join the fellowship. Authentic Hellfire Club raglan tee, as seen in Season 4.",
        rarity: "Uncommon"
    },
    {
        id: 2,
        name: "Steve's Spiked Bat",
        category: "Collectibles",
        price: "$450.00",
        image: "https://images.unsplash.com/photo-1612810806563-4cb8265db55f?q=80&w=1000&auto=format&fit=crop", // Placeholder
        description: "Handcrafted prop replica. Every nail placed with survivor precision. Perfect for Demogorgons.",
        rarity: "Legendary"
    },
    {
        id: 3,
        name: "Demopet Egg",
        category: "Pets",
        price: "$150.00",
        image: "https://images.unsplash.com/photo-1516331138075-f3ad1e8457cb?q=80&w=1000&auto=format&fit=crop", // Placeholder
        description: "A mysterious egg found in the tunnels. Keep it away from 3 Musketeers bars.",
        rarity: "Epic"
    },
    {
        id: 4,
        name: "Waffle Box Radio",
        category: "Electronics",
        price: "$85.00",
        image: "https://images.unsplash.com/photo-1558977528-426f6c52fa61?q=80&w=1000&auto=format&fit=crop", // Placeholder
        description: "Retro-styled AM/FM radio disguised as a frozen waffle box. Psychic range included.",
        rarity: "Rare"
    }
];

const ProductCard = ({ product }: { product: typeof products[0] }) => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setMousePos({ x, y });
    };

    return (
        <motion.div
            className="relative group bg-neutral-900 border border-white/5 rounded-2xl overflow-hidden cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setMousePos({ x: 0, y: 0 })}
            style={{
                perspective: "1000px"
            }}
        >
            <motion.div
                className="relative h-full w-full p-6 transition-all duration-200 ease-out"
                animate={{
                    rotateY: mousePos.x * 20,
                    rotateX: -mousePos.y * 20,
                }}
            >
                {/* Product Image Area */}
                <div className="relative aspect-square rounded-xl overflow-hidden bg-black mb-6">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                    {/* Rarity Badge */}
                    <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${product.rarity === 'Legendary' ? 'bg-orange-500/10 border-orange-500 text-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.3)]' :
                        product.rarity === 'Epic' ? 'bg-purple-500/10 border-purple-500 text-purple-500' :
                            'bg-blue-500/10 border-blue-500 text-blue-500'
                        }`}>
                        {product.rarity}
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-red-500 text-[10px] uppercase font-bold tracking-widest mb-1">{product.category}</p>
                            <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors">{product.name}</h3>
                        </div>
                        <p className="text-white font-bold text-lg">{product.price}</p>
                    </div>
                    <p className="text-white/40 text-sm leading-relaxed line-clamp-2">
                        "{product.description}"
                    </p>

                    {/* Dynamic "Buy" Button that appears on hover */}
                    <motion.button
                        className="w-full py-3 bg-red-600/10 border border-red-600/30 text-red-500 font-bold uppercase tracking-widest text-xs hover:bg-red-600 hover:text-white transition-all duration-300"
                    >
                        Secure Item
                    </motion.button>
                </div>
            </motion.div>

            {/* Hover Glow Effect */}
            <div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                style={{
                    background: `radial-gradient(circle at ${(mousePos.x + 0.5) * 100}% ${(mousePos.y + 0.5) * 100}%, white 0%, transparent 50%)`
                }}
            />
        </motion.div>
    );
};

export default function ProductGrid() {
    return (
        <section className="bg-black py-24 px-6 md:px-20 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold text-white uppercase tracking-tighter mb-4">
                            New <span className="text-red-600">Arrivals</span>
                        </h2>
                        <div className="w-20 h-1 bg-red-600" />
                    </div>
                    <div className="flex gap-4">
                        <button className="text-white/40 hover:text-white transition-colors uppercase tracking-widest text-xs font-bold border-b border-white/10 pb-1">All Items</button>
                        <button className="text-white/40 hover:text-white transition-colors uppercase tracking-widest text-xs font-bold border-b border-transparent pb-1">Clothing</button>
                        <button className="text-white/40 hover:text-white transition-colors uppercase tracking-widest text-xs font-bold border-b border-transparent pb-1">Artifacts</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
