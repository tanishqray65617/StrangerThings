"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const chapters = [
    {
        id: "storyline",
        title: "Chapter 1: The Hellfire Club",
        content: "Dustin and Mike join Eddie Munson for a high-stakes D&D game, but the 'fantasy' monsters start feeling too real as strange atmospheric shifts occur across Hawkins.",
        mission: "Scavenge for 'Party Supplies' across the school and arcade."
    },
    {
        title: "Chapter 2: The Hospital Horror (BOSS 1: Mrs. Driscoll)",
        content: "The first signs of 'The Flayed' appear at Hawkins Memorial Hospital. You must navigate the dark corridors to investigate a report of a patient acting like a predatory animal.",
        boss: "Mrs. Driscoll. She moves erratically and uses chemical spills as area-of-effect attacks.",
        reward: "Unlocks the 'Nancy Wheeler' playable character."
    },
    {
        title: "Chapter 3: The Curse of Vecna",
        content: "Max begins hearing a grandfather clock chiming. The Party realizes a new, psychic threat is targeting Hawkins’ youth from a different dimension.",
        mission: "'The Dear Billy Walkthrough.' Explore the Creel House to find the origin of the curse."
    },
    {
        title: "Chapter 4: Steel Mill Showdown (BOSS 2: Flayed Billy)",
        content: "The Mind Flayer’s general is gathering 'The Flayed' at the Old Steel Mill to build a physical vessel. You must intercept him before the transformation is complete.",
        boss: "Flayed Billy. A high-speed combatant who uses a spiked pipe and can summon 'Flayed Thralls' to distract you.",
        reward: "Unlocks the 'Steve Harrington' spiked-bat upgrade."
    },
    {
        title: "Chapter 5: Project Nina & The Silo",
        content: "Eleven travels to a secret desert lab to regain her powers, while the Hawkins crew discovers the 'Watergate' entrance at the bottom of Lover’s Lake.",
        mission: "Parallel gameplay—Switch between Eleven in the desert and the Party in the 'Upside Down' lake."
    },
    {
        title: "Chapter 6: The Starcourt Siege (BOSS 3: The Mind Flayer)",
        content: "The massive multi-limbed Flesh Flayer emerges at the Starcourt Mall. This is the ultimate test of teamwork as you use the mall’s environment to survive.",
        boss: "The Mind Flayer. A multi-stage fight where you must destroy its limbs using fireworks and environmental traps.",
        reward: "Unlocks 'The Void' fast-travel mechanic."
    },
    {
        title: "Chapter 7: The Four Bells",
        content: "The plan is set. The party must split up into four groups across dimensions to distract the hive mind while Max acts as bait in the Creel House.",
        mission: "Survival mode. Hold off waves of Demo-bats while the 'Master of Puppets' guitar solo plays to keep them at bay."
    },
    {
        title: "Chapter 8: The Mind Lair (FINAL BOSS: Vecna)",
        content: "The final descent. You enter Vecna’s mind palace to save Max and sever the connection between the Upside Down and Hawkins.",
        boss: "Vecna. A psychological boss fight where the environment shifts (turning into the Hawkins Lab, then the Creel House). You must use 'Music Fragments' to stay grounded and deal damage.",
        reward: "'True Ending' cutscene and 100% Completion Badge."
    }
];

export default function Storyline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Create ranges for 4 stages (2 chapters per stage)
    const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.25], [1, 1, 0]);
    const opacity2 = useTransform(scrollYProgress, [0.15, 0.3, 0.5, 0.55], [0, 1, 1, 0]);
    const opacity3 = useTransform(scrollYProgress, [0.45, 0.6, 0.8, 0.85], [0, 1, 1, 0]);
    const opacity4 = useTransform(scrollYProgress, [0.75, 0.9, 1], [0, 1, 1]);

    const opacities = [opacity1, opacity1, opacity2, opacity2, opacity3, opacity3, opacity4, opacity4];

    return (
        <section ref={containerRef} id="storyline" className="relative h-[400vh] bg-black">
            <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
                {/* Section Header */}
                <div className="absolute top-24 left-12 md:left-32 z-40 w-full max-w-7xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-white uppercase tracking-tighter mb-4">
                        Story Line
                    </h2>
                    <div className="w-20 h-1 bg-red-600" />
                </div>

                {/* Background Text Accent */}
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] select-none pointer-events-none">
                    <h2 className="text-[30vw] font-bold uppercase whitespace-nowrap">STORYLINE</h2>
                </div>

                <div className="max-w-7xl mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-2 gap-12 w-full">
                    {/* Chapter Display */}
                    {Array.from({ length: 4 }).map((_, i) => {
                        const chapterIndex1 = i * 2;
                        const chapterIndex2 = i * 2 + 1;
                        const opacity = [opacity1, opacity2, opacity3, opacity4][i];

                        return (
                            <motion.div
                                key={i}
                                style={{ opacity }}
                                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl px-6 md:px-20 pointer-events-auto">
                                    {[chapters[chapterIndex1], chapters[chapterIndex2]].map((chapter, idx) => (
                                        <div key={idx} className="bg-neutral-900/40 backdrop-blur-md p-8 border border-white/5 rounded-none relative">
                                            <div className="absolute -top-4 -left-4 w-12 h-12 flex items-center justify-center bg-red-600 text-white font-heading font-bold text-xl">
                                                {chapterIndex1 + idx + 1}
                                            </div>

                                            <h3 className="text-xl md:text-2xl font-heading font-bold text-white uppercase mb-4 mt-2">
                                                {chapter.title.split(":")[0]}
                                                <span className="block text-red-600 text-sm mt-1">{chapter.title.split(":")[1]}</span>
                                            </h3>

                                            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                                {chapter.content}
                                            </p>

                                            {chapter.mission && (
                                                <div className="mb-4">
                                                    <span className="text-[10px] text-red-600 font-bold uppercase tracking-widest block mb-1">Mission</span>
                                                    <p className="text-white text-xs">{chapter.mission}</p>
                                                </div>
                                            )}

                                            {chapter.boss && (
                                                <div className="mb-4">
                                                    <span className="text-[10px] text-red-600 font-bold uppercase tracking-widest block mb-1">The Boss</span>
                                                    <p className="text-white text-xs">{chapter.boss}</p>
                                                </div>
                                            )}

                                            {chapter.reward && (
                                                <div className="p-3 bg-red-600/10 border border-red-600/30">
                                                    <span className="text-[10px] text-red-600 font-bold uppercase tracking-widest block mb-1">Victory Reward</span>
                                                    <p className="text-white text-xs italic">{chapter.reward}</p>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Vertical Progress Bar */}
                <div className="absolute right-10 top-1/2 -translate-y-1/2 h-1/2 w-px bg-white/10">
                    <motion.div
                        className="w-full bg-red-600 origin-top"
                        style={{ scaleY: scrollYProgress }}
                    />
                </div>
            </div>
        </section>
    );
}
