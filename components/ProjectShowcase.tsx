"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const projects = [
    {
        id: 1,
        title: "The Terminal Escape",
        image: "/content-folder/project1.jpeg",
        video: "/content-folder/project1.mp4",
        link: "#",
    },
    {
        id: 2,
        title: "Vanishing of Will Byers",
        image: "/content-folder/project2.png",
        video: "/content-folder/project2.mp4",
        link: "/upside-down-vr/index.html",
    },
    {
        id: 3,
        title: "The Secret Message",
        image: "/content-folder/project3.jpg",
        video: "/content-folder/project3.mp4",
        link: "/secret-message/index.html",
    },
    {
        id: 4,
        title: "Trio Luck : The Game",
        image: "/content-folder/project4.png",
        video: "/content-folder/project4.mp4",
        link: "/hawkins-control-ui/index.html",
    },
];

const ProjectCard = ({ project }: { project: typeof projects[0] }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl bg-neutral-800 border border-white/10 group cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => {
                if (project.link && project.link !== "#") {
                    window.open(project.link, "_blank");
                }
            }}
        >
            {/* Background Video (Hover state) */}
            {isHovered ? (
                <video
                    src={project.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                />
            ) : (
                <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
                />
            )}

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 p-6 z-10 w-full">
                <h3 className="text-lg font-bold text-white tracking-tight uppercase mb-1">
                    {project.title}
                </h3>
                <p className="text-white/60 text-[10px] font-bold tracking-widest uppercase">EXPLORE PROJECT</p>
            </div>
        </motion.div>
    );
};

export default function ProjectShowcase() {
    return (
        <section id="fan-art" className="relative h-screen bg-black overflow-hidden flex flex-col items-center">
            {/* Background Video */}
            <div className="absolute inset-0 w-full h-full">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover brightness-[0.25]"
                    src="/content-folder/demovid2.mp4"
                />
            </div>

            {/* Section Heading - Styled like AboutSection h2 but in white */}
            <div className="relative z-10 mt-28 px-6 md:px-20 w-full text-left max-w-7xl">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-6"
                >
                    FAN CREATIONS
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-white/60 text-sm md:text-base tracking-wide max-w-xl leading-relaxed"
                >
                    A curated collection of community-driven projects, tributes, and interactive concepts inspired by the Hawkins universe. Dive into the creations that keep the mystery alive.
                </motion.p>
            </div>

            {/* Static Card Grid at the Bottom */}
            <div className="absolute bottom-12 left-0 w-full z-10 px-6">
                <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
}
