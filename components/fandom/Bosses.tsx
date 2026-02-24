"use client";

import { motion } from "framer-motion";

const bosses = [
    {
        name: "Mrs Driscoll",
        title: "The Turned",
        description: "This boss is fairly easy and the trick is to turn on the lights as she is invulnerable at the dark. To keep control of the fight, don't let the rats accumulate. Kill them as they appear. She has around 850 HP.",
        image: "/content-folder/bs1.png",
        color: "#991b1b"
    },
    {
        name: "Billy Hargrove",
        title: "The Flayed Hero",
        description: "This boss is maybe the harder one of the 4 bosses for PC players. Flayed Billy becomes vulnerable after hitting a wall and you need to avoid getting hit him while he runs. One trick that helps is to clear the boxes from the rooms as soon as possible and again, don't let the rats accumulate.",
        image: "/content-folder/bs2.png",
        color: "#E70910"
    },
    {
        name: "Mind Flayer",
        title: "The Goliath",
        description: "This monster can be intimidating at first, but with the right tricks is fairly easy as its attacks follow a pattern. It's a 2 stages boss, at the first stage you will attack him with single cannon shots and at the second stage it's necessary to aim all cannons at him.",
        image: "/content-folder/bs3.png",
        color: "#b91c1c"
    },
    {
        name: "Vecna",
        title: "The Dark Wizard",
        description: "The ultimate shadow orchestrator. This fight is a multi-dimensional nightmare. Vecna uses psychic tethers that drain HP; you must find 'Max's Music' boxes to break the connection. In the final phase, the barrier collapses, requiring every party member to strike simultaneously during his clock-chiming vulnerability.",
        image: "/content-folder/bs4.jpg",
        color: "#450a0a"
    }
];

export default function Bosses() {
    return (
        <section id="bosses" className="py-24 bg-neutral-950 px-6 md:px-20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-white uppercase tracking-tighter mb-4">
                        The <span className="text-red-600">Bosses</span>
                    </h2>
                    <div className="w-20 h-1 bg-red-600" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {bosses.map((boss, index) => (
                        <motion.div
                            key={boss.name}
                            initial={{ opacity: 0, scale: 0.98 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="relative group aspect-video overflow-hidden rounded-none border border-white/5 cursor-pointer"
                        >
                            <img
                                src={boss.image}
                                alt={boss.name}
                                className="absolute inset-0 w-full h-full object-cover brightness-[0.5] group-hover:brightness-[0.6] transition-all duration-700 group-hover:scale-105"
                            />

                            {/* Gradient Overlay - Only on Hover */}
                            <div
                                className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                            />

                            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-14">
                                <div className="max-w-xl">
                                    {/* Heading Area - Disappears on Hover */}
                                    <div className="group-hover:opacity-0 transition-opacity duration-500 transform group-hover:-translate-y-4">
                                        <span className="text-gray-400 text-xs font-bold uppercase tracking-[0.4em] mb-4 block">
                                            {boss.title}
                                        </span>
                                        <h3 className="text-4xl md:text-5xl font-heading font-bold text-white uppercase tracking-tighter">
                                            {boss.name}
                                        </h3>
                                    </div>

                                    {/* Content Area - Appears on Hover */}
                                    <div className="absolute bottom-8 md:bottom-14 left-8 md:left-14 right-8 md:right-14 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 pointer-events-none">
                                        <p className="text-gray-200 text-sm md:text-base leading-relaxed font-medium">
                                            {boss.description}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Corner Accents */}
                            <div className="absolute top-6 left-6 w-6 h-6 border-t border-l border-white/20 group-hover:border-red-600/50 transition-colors duration-500" />
                            <div className="absolute bottom-6 right-6 w-6 h-6 border-b border-r border-white/20 group-hover:border-red-600/50 transition-colors duration-500" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
