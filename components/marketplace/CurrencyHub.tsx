"use client";

import { motion } from "framer-motion";

const gemPacks = [
    { name: "Fistful of Gems", amount: 80, price: "₹29", icon: "♦" },
    { name: "Pouch of Gems", amount: 500, price: "₹129", icon: "♦♦" },
    { name: "Bucket of Gems", amount: 1200, price: "₹269", icon: "♦♦♦" },
    { name: "Barrel of Gems", amount: 2500, price: "₹549", icon: "📦" },
    { name: "Wagon of Gems", amount: 6500, price: "₹1299", icon: "🛒" },
    { name: "Mountain of Gems", amount: 14000, price: "₹2699", icon: "🌋" },
];

const coinExchanges = [
    { name: "Pouch of Gold", amount: 1000, price: 60, icon: "●" },
    { name: "Bucket of Gold", amount: 10000, price: 500, icon: "●●" },
    { name: "Wagon of Gold", amount: 100000, price: 4500, icon: "●●●" },
];

export default function CurrencyHub() {
    return (
        <section className="py-32 px-6 bg-neutral-950 relative overflow-hidden group">
            {/* Background Image */}
            <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-15 transition-opacity duration-1000">
                <img
                    src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2000&auto=format&fit=crop"
                    className="w-full h-full object-cover"
                    alt="Industrial Vault"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-20">
                    <motion.h2
                        className="text-5xl md:text-7xl font-serif text-white uppercase tracking-tighter mb-4"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Currency <span className="text-red-700">Vault</span>
                    </motion.h2>
                    <div className="flex justify-center gap-10 text-[10px] font-bold uppercase tracking-[0.5em] font-serif">
                        <div className="flex items-center gap-2 text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.5)] cursor-pointer hover:text-white transition-colors">
                            <img src="/content-folder/gem.png" alt="" className="w-3 h-3 object-contain" />
                            <span>Gems Hub</span>
                        </div>
                        <span className="text-white/10">|</span>
                        <div className="flex items-center gap-2 text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)] cursor-pointer hover:text-white transition-colors">
                            <img src="/content-folder/coin.png" alt="" className="w-3 h-3 object-contain" />
                            <span>Gold Reserve</span>
                        </div>
                    </div>
                </div>

                {/* Gems Section */}
                <div className="mb-20">
                    <div className="flex items-center gap-4 mb-10">
                        <img src="/content-folder/gem.png" alt="Gems" className="w-8 h-8 object-contain" />
                        <h3 className="text-lg font-bold text-white uppercase tracking-widest">Gem Store</h3>
                        <div className="h-px flex-1 bg-blue-500/20" />
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {gemPacks.map((pack) => (
                            <motion.div
                                key={pack.name}
                                className="bg-neutral-900/50 border border-blue-500/10 p-6 flex flex-col items-center group hover:bg-blue-500/5 hover:border-blue-500/30 transition-all cursor-pointer"
                                whileHover={{ scale: 1.05 }}
                            >
                                <div className="h-12 flex items-center justify-center mb-4">
                                    <img src="/content-folder/gem.png" alt="" className="w-10 h-10 object-contain group-hover:scale-110 transition-transform" />
                                </div>
                                <span className="text-white font-black text-xl mb-1">{pack.amount}</span>
                                <span className="text-white/40 text-[9px] uppercase font-bold mb-6 text-center leading-tight">{pack.name}</span>
                                <button className="w-full py-2 bg-blue-600/10 border border-blue-500/30 text-blue-400 text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-colors">
                                    {pack.price}
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Coins Section */}
                <div>
                    <div className="flex items-center gap-4 mb-10">
                        <img src="/content-folder/coin.png" alt="Coins" className="w-8 h-8 object-contain" />
                        <h3 className="text-lg font-bold text-white uppercase tracking-widest">Gold Exchange</h3>
                        <div className="h-px flex-1 bg-yellow-500/20" />
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {coinExchanges.map((ex) => (
                            <motion.div
                                key={ex.name}
                                className="bg-neutral-900/50 border border-yellow-500/10 p-8 flex justify-between items-center group hover:bg-yellow-500/5 hover:border-yellow-500/30 transition-all cursor-pointer rounded-xl"
                                whileHover={{ x: 10 }}
                            >
                                <div className="flex items-center gap-6">
                                    <img src="/content-folder/coin.png" alt="Coins" className="w-12 h-12 object-contain" />
                                    <div>
                                        <h4 className="text-white font-black text-2xl mb-1">{ex.amount.toLocaleString()}</h4>
                                        <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest">{ex.name}</p>
                                    </div>
                                </div>
                                <button className="px-6 py-3 bg-yellow-500 text-black text-[10px] font-black uppercase tracking-widest hover:bg-yellow-400 transition-colors flex items-center gap-2">
                                    <img src="/content-folder/gem.png" alt="" className="w-3 h-3 object-contain invert" /> {ex.price}
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
