"use client";

import { motion } from "framer-motion";
import MarketplaceNavbar from "@/components/marketplace/MarketplaceNavbar";
import MarketplaceHero from "@/components/marketplace/MarketplaceHero";
import StorePass from "@/components/marketplace/StorePass";
import LatestReleases from "@/components/marketplace/LatestReleases";
import ProductCategorySection from "@/components/marketplace/ProductCategorySection";

const skins = [
    { id: "s1", name: "Steve (Scoops Ahoy)", price: 450, image: "https://images.unsplash.com/photo-1520004434532-668416a08753?q=80&w=1000&auto=format&fit=crop", rarity: "Epic" },
    { id: "s2", name: "Nancy (Investigator)", price: 300, image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop", rarity: "Rare" },
    { id: "s3", name: "Dustin (Camp Know Where)", price: 350, image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1000&auto=format&fit=crop", rarity: "Rare" },
    { id: "s4", name: "Billy (Lifeguard)", price: 600, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop", rarity: "Legendary" },
];

const weapons = [
    { id: "w1", name: "Spiked Bat", price: 500, image: "https://images.unsplash.com/photo-1612810806563-4cb8265db55f?q=80&w=1000&auto=format&fit=crop", rarity: "Legendary" },
    { id: "w2", name: "Slingshot (Pro)", price: 150, image: "https://images.unsplash.com/photo-1516331138075-f3ad1e8457cb?q=80&w=1000&auto=format&fit=crop", rarity: "Rare" },
    { id: "w3", name: "Waffle Launcher", price: 800, image: "https://images.unsplash.com/photo-1558977528-426f6c52fa61?q=80&w=1000&auto=format&fit=crop", rarity: "Exotic" },
    { id: "w4", name: "Police Revolver", price: 400, image: "https://images.unsplash.com/photo-1606509035543-0d8d9915c103?q=80&w=1000&auto=format&fit=crop", rarity: "Epic" },
    { id: "w5", name: "Ax of Despair", price: 550, image: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?q=80&w=1000&auto=format&fit=crop", rarity: "Legendary" },
    { id: "w6", name: "Nail Bat", price: 450, image: "https://images.unsplash.com/photo-1612810806563-4cb8265db55f?q=80&w=1000&auto=format&fit=crop", rarity: "Epic" },
    { id: "w7", name: "Combat Knife", price: 200, image: "https://images.unsplash.com/photo-1519750157634-b6d493a0f77c?q=80&w=1000&auto=format&fit=crop", rarity: "Common" },
    { id: "w8", name: "Molotov Cocktails", price: 300, image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=1000&auto=format&fit=crop", rarity: "Rare" },
];

const characters = [
    { id: "c1", name: "Eleven", price: 1200, image: "https://images.unsplash.com/photo-1599824419020-3b8c63afa652?q=80&w=1000&auto=format&fit=crop", rarity: "Legendary" },
    { id: "c2", name: "Mike", price: 800, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop", rarity: "Epic" },
    { id: "c3", name: "Will", price: 800, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop", rarity: "Epic" },
    { id: "c4", name: "Lucas", price: 800, image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=1000&auto=format&fit=crop", rarity: "Epic" },
];

export default function MarketplacePage() {
    return (
        <main className="relative bg-black min-h-screen">
            <MarketplaceNavbar />
            {/* Marketplace Sections */}
            <MarketplaceHero />
            {/* Content Sections with Global Background */}
            <div className="relative">
                {/* Global Background Layer */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <div className="sticky top-0 h-screen w-full">
                        <img
                            src="/content-folder/market-background.jpg"
                            alt=""
                            className="w-full h-full object-cover opacity-50"
                        />
                        <div className="absolute inset-0 bg-black/40" />
                    </div>
                </div>

                {/* Overlaid Content */}
                <div className="relative z-10">
                    <StorePass />
                    <LatestReleases />

                    <ProductCategorySection id="skins" title="Elite Skins" products={skins} />
                    <ProductCategorySection id="armoury" title="Armory" products={weapons} columns={4} />
                    <ProductCategorySection id="characters" title="Early Access" products={characters} />

                    {/* Merch Section */}
                    <section id="merch" className="py-32 px-6 relative overflow-hidden">
                        <div className="max-w-7xl mx-auto text-center">
                            <h2 className="text-4xl md:text-6xl font-serif text-white uppercase tracking-tighter mb-8">
                                The <span className="text-red-700">Merch</span> Shelf
                            </h2>
                            <p className="text-white/40 uppercase tracking-[0.4em] text-xs font-bold mb-16">Official Gear from Hawkins & Beyond</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 text-left">
                                {[
                                    { name: "Hellfire Club Tee", price: "$25", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop" },
                                    { name: "Classic Cassette Player", price: "$45", image: "https://images.unsplash.com/photo-1594913785162-e6785b42defa?q=80&w=1000&auto=format&fit=crop" },
                                    { name: "Surfer Boy Pizza Box", price: "$15", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=1000&auto=format&fit=crop" },
                                    { name: "Hawkins High Hoodie", price: "$40", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop" },
                                    { name: "Starcourt Mall Tote", price: "$20", image: "https://images.unsplash.com/photo-1544816153-12ad5d713297?q=80&w=1000&auto=format&fit=crop" }
                                ].map((item) => (
                                    <motion.div
                                        key={item.name}
                                        className="group cursor-pointer"
                                        whileHover={{ y: -10 }}
                                    >
                                        <div className="aspect-[4/5] bg-black mb-6 overflow-hidden rounded-3xl border border-white/5 group-hover:border-red-600/50 transition-all duration-500 shadow-2xl">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" />
                                        </div>
                                        <h3 className="text-2xl font-serif text-white mb-2 uppercase tracking-widest">{item.name}</h3>
                                        <p className="text-red-600 font-black tracking-widest">{item.price}</p>
                                    </motion.div>
                                ))}

                                {/* Coming Soon Card */}
                                <motion.div
                                    className="aspect-[4/5] flex flex-col items-center justify-center p-8 rounded-3xl border-2 border-dashed border-white/10 bg-white/5 group hover:bg-white/10 transition-all"
                                    whileHover={{ scale: 0.98 }}
                                >
                                    <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-6 animate-pulse">
                                        <span className="text-white/40 text-2xl">+</span>
                                    </div>
                                    <h3 className="text-xl font-serif text-white/60 uppercase tracking-widest mb-2">More Artifacts</h3>
                                    <p className="text-white/20 text-[10px] uppercase tracking-[0.2em] font-bold">Coming Soon</p>
                                </motion.div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            {/* Global Marketplace Aesthetic Elements */}
            <div className="fixed inset-0 pointer-events-none z-50">
                {/* Vignette */}
                <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,1)]" />

                {/* Random Flicker Overlay (Subtle) */}
                <div className="absolute inset-0 bg-red-600/5 mix-blend-overlay animate-pulse opacity-20" />
            </div>

        </main>
    );
}
