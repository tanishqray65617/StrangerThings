import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CircularGallery from "./CircularGallery";

const characters = [
    {
        name: "Eleven",
        role: "The Mage",
        image: "/content-folder/eleven.png",
        color: "#E70910",
        specialAbility: "Psychic Pulse",
        mainAttack: "Telekinetic Crush",
        bio: "Harnesses raw psionic energy to manipulate objects and disorient enemies."
    },
    {
        name: "Mike",
        role: "The Paladin",
        image: "/content-folder/mike.png",
        color: "#3b82f6",
        specialAbility: "Tactical Call",
        mainAttack: "Paladin Shield Strike",
        bio: "A natural leader who buffs party defense and coordinates combined strikes."
    },
    {
        name: "Dustin",
        role: "The Bard",
        image: "/content-folder/dustin.png",
        color: "#10b981",
        specialAbility: "Cerebro Signal",
        mainAttack: "Compass Throw",
        bio: "Uses tech to track enemies and provide vital battlefield intel."
    },
    {
        name: "Lucas",
        role: "The Ranger",
        image: "/content-folder/lucas.png",
        color: "#f59e0b",
        specialAbility: "Wrist Rocket Mastery",
        mainAttack: "Projectile Barrage",
        bio: "Long-range specialist capable of pinning down enemies from a distance."
    },
    {
        name: "Will",
        role: "The Cleric",
        image: "/content-folder/will.png",
        color: "#8b5cf6",
        specialAbility: "Shadow Sense",
        mainAttack: "True Sight Beam",
        bio: "Connected to the Upside Down, allowing him to anticipate hidden threats."
    },
    {
        name: "Max",
        role: "The Zoomer",
        image: "/content-folder/max.png",
        color: "#fb923c",
        specialAbility: "Skateboard Rush",
        mainAttack: "Walkman Distraction",
        bio: "High mobility scout who uses music to counter psychic interference."
    },
    {
        name: "Steve",
        role: "The Babysitter",
        image: "/content-folder/steve.png",
        color: "#60a5fa",
        specialAbility: "Protective Instinct",
        mainAttack: "Nail-Bat Swing",
        bio: "Front-line tank who excels at drawing aggro and heavy melee combat."
    },
    {
        name: "Nancy",
        role: "The Reporter",
        image: "/content-folder/nancy.png",
        color: "#f472b6",
        specialAbility: "Critical Insight",
        mainAttack: "Sharp-Shooter",
        bio: "Marks weak points and delivers precise, high-damage strikes."
    },
    {
        name: "Jonathan",
        role: "The Photographer",
        image: "/content-folder/johnathon.png",
        color: "#a8a29e",
        specialAbility: "Flash Exposure",
        mainAttack: "Camera Flash Blind",
        bio: "Stuns groups of enemies using high-intensity camera equipment."
    },
    {
        name: "Joyce",
        role: "The Matriarch",
        image: "/content-folder/joyce.png",
        color: "#2dd4bf",
        specialAbility: "Logic Chain",
        mainAttack: "Christmas Light Burst",
        bio: "Support specialist who uses unconventional logic to solve environmental puzzles."
    },
    {
        name: "Erica",
        role: "The Strategist",
        image: "/content-folder/erica.png",
        color: "#e879f9",
        specialAbility: "Vent Crawl",
        mainAttack: "Capitalist Critique",
        bio: "Small-stature specialist who can access unreachable areas and bypass traps."
    },
    {
        name: "Hopper",
        role: "The Deputy",
        image: "/content-folder/hopper.png",
        color: "#78350f",
        specialAbility: "Law Enforcement",
        mainAttack: "Heavy Pistol Punch",
        bio: "Rugged enforcer with high durability and powerful close-range knockbacks."
    },
];

export default function CharacterArchive() {
    const [selectedChar, setSelectedChar] = useState<typeof characters[0] | null>(null);

    const galleryItems = characters.map(char => ({
        image: char.image,
        text: char.name
    }));

    // Function to handle opening the dialogue box from outside the WebGL canvas
    // Since OGL click handling is complex, we'll provide a selection UI alongside or a "Details" trigger
    const handleSelectFromGallery = () => {
        // For now, let's allow finding the "current" character or just choosing from a quick-list
        // Modern approach: Use the gallery as the visual centerpiece and a small list below for selection
    };

    return (
        <section id="crew" className="pt-16 pb-24 bg-black px-6 md:px-20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto mb-2 relative z-10">
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-white uppercase tracking-tighter mb-4">
                    Meet the <span className="text-red-600">Party</span>
                </h2>
                <div className="w-20 h-1 bg-red-600" />
                <p className="text-gray-400 mt-6 max-w-2xl font-heading text-sm leading-relaxed">
                    Play as any of the 12 unique in-game characters, each with their own iconic special powers
                    and tactical skills to master on your journey through Hawkins.
                </p>
                <p className="text-gray-500 mt-4 font-heading text-xs uppercase tracking-[0.3em]">Scroll to navigate • Click below for Stats</p>
            </div>

            {/* Circular Gallery Section */}
            <div className="relative h-[500px] w-full mb-4 cursor-grab active:cursor-grabbing group">
                <CircularGallery
                    items={galleryItems}
                    bend={4}
                    textColor="#ffffff"
                    borderRadius={0.05}
                    scrollEase={0.05}
                    scrollSpeed={2}
                />
                {/* Visual Overlay to indicate scrolling */}
                <div className="absolute inset-x-0 bottom-0 py-8 bg-gradient-to-t from-black to-transparent pointer-events-none" />
            </div>

            {/* Selection Grid (Mini Icons) for Stats Trigger */}
            <div className="max-w-4xl mx-auto grid grid-cols-6 md:grid-cols-12 gap-2 relative z-10">
                {characters.map((char) => (
                    <motion.button
                        key={char.name}
                        whileHover={{ scale: 1.2, zIndex: 20 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setSelectedChar(char)}
                        className={`aspect-square bg-neutral-900/50 p-2 border transition-all ${selectedChar?.name === char.name ? 'border-red-600' : 'border-white/5 opacity-40 hover:opacity-100 hover:border-white/20'}`}
                    >
                        <img
                            src={char.image}
                            alt={char.name}
                            className="w-full h-full object-contain"
                            style={{ imageRendering: 'pixelated' }}
                        />
                    </motion.button>
                ))}
            </div>

            {/* Stats Dialogue Overlay */}
            <AnimatePresence>
                {selectedChar && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center px-6 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm pointer-events-auto"
                            onClick={() => setSelectedChar(null)}
                        />

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="relative w-full max-w-2xl bg-neutral-900 border-2 border-red-600 p-8 md:p-12 pointer-events-auto"
                        >
                            {/* Dialogue Box Corner Accents */}
                            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-red-600 -translate-x-2 -translate-y-2" />
                            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-red-600 translate-x-2 -translate-y-2" />
                            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-red-600 -translate-x-2 translate-y-2" />
                            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-red-600 translate-x-2 translate-y-2" />

                            <button
                                onClick={() => setSelectedChar(null)}
                                className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>

                            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                                {/* Character Spirit Large */}
                                <div className="w-32 h-32 md:w-48 md:h-48 bg-black/40 border border-white/10 flex items-center justify-center p-4">
                                    <img
                                        src={selectedChar.image}
                                        alt={selectedChar.name}
                                        className="w-full h-full object-contain"
                                        style={{ imageRendering: 'pixelated' }}
                                    />
                                </div>

                                {/* Stats Content */}
                                <div className="flex-1 text-center md:text-left">
                                    <span className="text-red-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-2 block">
                                        {selectedChar.role}
                                    </span>
                                    <h3 className="text-3xl md:text-5xl font-heading font-bold text-white uppercase mb-6 tracking-tighter">
                                        {selectedChar.name}
                                    </h3>

                                    <div className="space-y-6">
                                        <div>
                                            <span className="text-white/40 text-[10px] uppercase font-bold tracking-widest block mb-2">Special Ability</span>
                                            <p className="text-white text-lg font-heading">{selectedChar.specialAbility}</p>
                                        </div>
                                        <div>
                                            <span className="text-white/40 text-[10px] uppercase font-bold tracking-widest block mb-2">Main Attack</span>
                                            <p className="text-white text-lg font-heading">{selectedChar.mainAttack}</p>
                                        </div>
                                        <div>
                                            <span className="text-white/40 text-[10px] uppercase font-bold tracking-widest block mb-2">Bio-Analysis</span>
                                            <p className="text-gray-400 text-sm leading-relaxed">{selectedChar.bio}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Button */}
                            <div className="mt-10 flex justify-center md:justify-end">
                                <button
                                    onClick={() => setSelectedChar(null)}
                                    className="bg-red-600 text-white px-8 py-2 font-bold uppercase tracking-widest text-xs hover:bg-red-700 transition-colors"
                                >
                                    Return to Party
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}

