"use client";

import { motion } from "framer-motion";
import MarketplaceNavbar from "@/components/marketplace/MarketplaceNavbar";
import MarketplaceHero from "@/components/marketplace/MarketplaceHero";
import StorePass from "@/components/marketplace/StorePass";
import LatestReleases from "@/components/marketplace/LatestReleases";
import ProductCategorySection from "@/components/marketplace/ProductCategorySection";

const skins = [
    { id: "s1", name: "Steve (Scoops Ahoy)", price: 450, image: "/content-folder/coming-soon.jpeg", rarity: "Epic" },
    { id: "s2", name: "Nancy (Investigator)", price: 300, image: "/content-folder/coming-soon.jpeg", rarity: "Rare" },
    { id: "s3", name: "Dustin (Camp Know Where)", price: 350, image: "/content-folder/coming-soon.jpeg", rarity: "Rare" },
    { id: "s4", name: "Billy (Lifeguard)", price: 600, image: "/content-folder/coming-soon.jpeg", rarity: "Legendary" },
];

const weapons = [
    { id: "w1", name: "Spiked Bat", price: 500, image: "/content-folder/spiked-bat.jpeg", rarity: "Legendary" },
    { id: "w2", name: "Slingshot (Pro)", price: 150, image: "/content-folder/slingshot.jpeg", rarity: "Rare" },
    { id: "w3", name: "Waffle Launcher", price: 800, image: "/content-folder/coming-soon.jpeg", rarity: "Exotic" },
    { id: "w4", name: "Police Revolver", price: 400, image: "/content-folder/revolver.jpeg", rarity: "Epic" },
    { id: "w5", name: "Ax of Despair", price: 550, image: "/content-folder/coming-soon.jpeg", rarity: "Legendary" },
    { id: "w6", name: "Nail Bat", price: 450, image: "/content-folder/coming-soon.jpeg", rarity: "Epic" },
    { id: "w7", name: "Combat Knife", price: 200, image: "/content-folder/coming-soon.jpeg", rarity: "Common" },
    { id: "w8", name: "Molotov Cocktails", price: 300, image: "/content-folder/coming-soon.jpeg", rarity: "Rare" },
];

const characters = [
    { id: "c1", name: "Eleven", price: 1200, image: "/content-folder/eleven.png", rarity: "Legendary" },
    { id: "c2", name: "Mike", price: 800, image: "/content-folder/mike.png", rarity: "Epic" },
    { id: "c3", name: "Will", price: 800, image: "/content-folder/will.png", rarity: "Epic" },
    { id: "c4", name: "Lucas", price: 800, image: "/content-folder/lucas.png", rarity: "Epic" },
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
                                    { name: "Hellfire Club Tee", price: "$25", image: "/content-folder/coming-soon.jpeg" },
                                    { name: "Classic Cassette Player", price: "$45", image: "/content-folder/coming-soon.jpeg" },
                                    { name: "Surfer Boy Pizza Box", price: "$15", image: "/content-folder/coming-soon.jpeg" },
                                    { name: "Hawkins High Hoodie", price: "$40", image: "/content-folder/coming-soon.jpeg" },
                                    { name: "Starcourt Mall Tote", price: "$20", image: "/content-folder/coming-soon.jpeg" }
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
