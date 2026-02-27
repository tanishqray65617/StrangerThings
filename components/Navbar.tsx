"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import MusicToggle from "./MusicToggle";

import { useLenis } from "lenis/react";

const navItems = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Fandom", href: "/fandom" },
    { name: "Marketplace", href: "#marketplace" },
    { name: "Fan-Art", href: "#fan-art" },
    { name: "Netflix", href: "https://www.netflix.com/title/80057281", target: "_blank" },
];

const fandomNavItems = [
    { name: "Home", href: "/fandom#" },
    { name: "Storyline", href: "/fandom#storyline" },
    { name: "Crew", href: "/fandom#crew" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const isFandomPage = pathname === "/fandom" || pathname.startsWith("/fandom/");
    const isMarketplacePage = pathname === "/marketplace" || pathname.startsWith("/marketplace/");
    const lenis = useLenis();

    if (isMarketplacePage) return null;

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        if (href.startsWith("#") || (isFandomPage && href.startsWith("/fandom#"))) {
            e.preventDefault();
            setIsOpen(false);
            const targetId = href.replace("#", "").replace("/fandom", "");
            if (targetId === "") {
                lenis?.scrollTo(0);
            } else {
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    lenis?.scrollTo(targetElement);
                }
            }
        }
    };

    const activeNavItems = isFandomPage ? fandomNavItems : navItems;

    return (
        <nav className={`fixed top-0 left-0 w-full h-[90px] px-[20px] md:px-[50px] flex justify-between items-center z-[1000] ${isFandomPage ? "bg-transparent" : "bg-gradient-to-b from-black/50 to-transparent"}`}>
            {/* Logo or Back to Home (Left) */}
            <div className="flex-none">
                {isFandomPage ? (
                    <Link
                        href="/"
                        className="border-2 border-white px-4 py-2 text-white font-heading text-[0.8rem] tracking-[2px] transition-all duration-300 hover:bg-white hover:text-black uppercase"
                    >
                        ← Back to Home
                    </Link>
                ) : (
                    <Link href="/" className="cursor-pointer transition-transform duration-300 hover:scale-105 drop-shadow-[0_0_5px_rgba(0,0,0,0.5)]">
                        <Image
                            src="/logo.png"
                            alt="Stranger Things Logo"
                            width={200}
                            height={60}
                            className="h-[60px] w-auto object-contain"
                            priority
                        />
                    </Link>
                )}
            </div>

            {/* Mobile Menu Button */}
            <div
                className="block md:hidden text-white text-[1.8rem] cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
            >
                ☰
            </div>

            {/* Navigation Links - Right Aligned */}
            <ul className={`
                fixed inset-0 bg-black/95 flex flex-col justify-center items-center gap-10 list-none m-0 p-0 transition-transform duration-300 ease-in-out z-[999]
                md:relative md:inset-auto md:bg-transparent md:flex-row md:justify-end md:gap-[40px] md:transform-none md:flex-1 md:mr-12
                ${isOpen ? "translate-x-0" : "translate-x-full md:translate-x-0"}
            `}>
                {/* Close Button for Mobile */}
                <div
                    className="absolute top-5 right-5 text-white text-3xl cursor-pointer md:hidden"
                    onClick={() => setIsOpen(false)}
                >
                    ✕
                </div>

                {activeNavItems.map((item) => (
                    <li key={item.name} className="relative group">
                        <Link
                            href={item.href}
                            target={(item as any).target}
                            className="text-white/85 font-heading text-[0.9rem] font-bold uppercase tracking-[2px] transition-all duration-300 hover:text-white hover:drop-shadow-[0_0_10px_#E70910]"
                            onClick={(e) => handleScroll(e as any, item.href)}
                        >
                            {item.name}
                            <span className="absolute left-0 -bottom-[5px] w-0 h-[2px] bg-[#E70910] shadow-[0_0_10px_#E70910] transition-all duration-300 ease-out group-hover:w-full" />
                        </Link>
                    </li>
                ))}

                {/* Music Toggle */}
                <li className="flex items-center ml-2">
                    <MusicToggle />
                </li>
            </ul>

            {/* Right Container (Empty or potentially other tools) */}
            <div className="flex-none hidden md:block w-[50px] invisible">
                {/* Spacer to balance the left side if needed, but flex-1 on ul handles it */}
            </div>
        </nav>
    );
}
