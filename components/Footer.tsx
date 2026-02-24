"use client";

import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="bg-black text-white py-12 px-6 md:px-20 border-t border-white/10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">

                {/* Copyright & Project */}
                <div className="flex flex-col items-center md:items-start space-y-2">
                    <p className="text-gray-400 text-sm tracking-widest uppercase">
                        &copy; {new Date().getFullYear()} <span className="text-red-600 font-heading font-bold">Ctrl + Create</span>
                    </p>
                    <p className="text-gray-500 text-xs tracking-tight">
                        Project for Ideathon 2026
                    </p>
                </div>

                {/* Developers */}
                <div className="flex flex-col items-center md:items-end space-y-2">
                    <p className="text-gray-400 text-xs tracking-widest uppercase mb-1">Developed By</p>
                    <div className="flex gap-4">
                        {["Tanishq", "Raunika", "Anushka"].map((dev) => (
                            <motion.span
                                key={dev}
                                whileHover={{ scale: 1.1, color: "#dc2626" }}
                                className="text-sm font-heading font-medium transition-colors"
                            >
                                {dev}
                            </motion.span>
                        ))}
                    </div>
                </div>

            </div>

            {/* Bottom Accent */}
            <div className="mt-8 flex justify-center">
                <div className="h-px w-24 bg-red-600/50 blur-[1px]" />
            </div>
        </footer>
    );
}
