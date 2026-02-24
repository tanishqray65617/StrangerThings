"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const LAUNCH_DATE = new Date("2026-11-06T00:00:00");

export default function PreOrderSection() {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date();
            const difference = LAUNCH_DATE.getTime() - now.getTime();

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60),
                });
            } else {
                clearInterval(timer);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <section className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 py-24 relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-900/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="z-10 w-full max-w-5xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-7xl font-heading font-bold tracking-tighter mb-4 text-white uppercase"
                >
                    The Adventure Awaits
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-red-600 font-heading font-bold tracking-widest uppercase mb-12"
                >
                    Launching Worldwide in
                </motion.p>

                {/* Countdown Timer */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-20 max-w-3xl mx-auto">
                    {[
                        { label: "Days", value: timeLeft.days },
                        { label: "Hours", value: timeLeft.hours },
                        { label: "Minutes", value: timeLeft.minutes },
                        { label: "Seconds", value: timeLeft.seconds },
                    ].map((item, index) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-neutral-900/50 border border-white/5 backdrop-blur-sm p-6 md:p-8 rounded-none flex flex-col items-center"
                        >
                            <span className="text-4xl md:text-6xl font-heading font-bold text-white mb-2 tabular-nums">
                                {String(item.value).padStart(2, '0')}
                            </span>
                            <span className="text-gray-500 text-xs md:text-sm tracking-widest uppercase font-heading font-bold">
                                {item.label}
                            </span>
                        </motion.div>
                    ))}
                </div>

                {/* Sign-up Form */}
                <div className="max-w-2xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h3 className="text-xl md:text-2xl font-heading text-gray-300">
                            Be the first to step into the Upside Down.
                        </h3>
                        <form className="flex flex-col md:flex-row gap-0 group shadow-2xl" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="flex-1 bg-black/60 border-2 border-white/20 px-6 py-5 text-white placeholder:text-gray-500 focus:outline-none focus:border-white transition-colors font-medium text-lg rounded-none"
                                required
                            />
                            <button
                                type="submit"
                                className="bg-[#E70910] hover:bg-[#C1070D] text-white px-10 py-5 font-heading font-bold text-lg tracking-wider transition-all duration-300 active:scale-95 whitespace-nowrap rounded-none uppercase"
                            >
                                Pre-Book Now
                            </button>
                        </form>
                        <p className="text-gray-500 text-xs tracking-tight">
                            *By signing up, you agree to our privacy policy and will receive exclusive game updates.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
