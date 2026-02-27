"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import MusicToggle from "../MusicToggle";

const StoreDropdown = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div
            className="relative"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            <button className="flex items-center gap-1 text-white/70 hover:text-red-500 transition-colors uppercase tracking-widest text-xs font-bold py-2">
                Store
                <svg className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="absolute top-full left-0 w-48 bg-black/90 backdrop-blur-xl border border-white/10 shadow-2xl z-[100] py-2"
                    >
                        {[
                            { name: "Pass", href: "#pass" },
                            { name: "Releases", href: "#releases" },
                            { name: "Skins", href: "#skins" },
                            { name: "Armoury", href: "#armoury" },
                            { name: "Characters", href: "#characters" },
                            { name: "Merch", href: "#merch" }
                        ].map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="block px-4 py-2 text-[10px] font-bold text-white/50 hover:text-red-500 hover:bg-white/5 transition-all uppercase tracking-widest"
                                onClick={() => setIsOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default function MarketplaceNavbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-[100] bg-transparent">
            <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
                {/* Left Side: Back Link */}
                <Link
                    href="/"
                    className="border-2 border-white px-4 py-2 text-white font-heading text-[0.8rem] tracking-[2px] transition-all duration-300 hover:bg-white hover:text-black uppercase font-bold"
                >
                    ← Back to Home
                </Link>

                <MusicToggle />

                {/* Right Side: Nav Items */}
                <div className="flex items-center gap-6 md:gap-10">
                    <div className="flex items-center gap-8 border-r border-white/10 pr-10">
                        <Link href="/marketplace" className="text-white hover:text-red-500 transition-colors uppercase tracking-widest text-xs font-bold">
                            Home
                        </Link>

                        <StoreDropdown />

                        <Link href="#" className="relative group p-2">
                            <svg className="w-5 h-5 text-white/70 group-hover:text-red-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.4 5M17 13l1.4 5M9 21h6" />
                            </svg>
                            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-black">2</span>
                        </Link>
                    </div>

                    {/* Currency Display */}
                    <div className="flex items-center gap-6 px-4 py-2 bg-white/5 rounded-full border border-white/10 backdrop-blur-md">
                        <div className="flex items-center gap-2">
                            <img src="/content-folder/coin.png" alt="Coins" className="w-5 h-5 object-contain" />
                            <span className="text-white font-bold text-xs">1,250</span>
                        </div>
                        <div className="w-px h-4 bg-white/20" />
                        <div className="flex items-center gap-2">
                            <img src="/content-folder/gem.png" alt="Gems" className="w-8 h-8 object-contain" />
                            <span className="text-white font-bold text-xs">85</span>
                        </div>
                    </div>

                    {/* Login / Signup */}
                    <div className="flex items-center gap-4 border-l border-white/10 pl-10">
                        <button className="text-white/50 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-widest">
                            Log In
                        </button>
                        <button className="bg-red-600 text-white px-5 py-2 rounded-sm text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                            Sign Up
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
