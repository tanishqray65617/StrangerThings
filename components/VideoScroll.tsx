"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent } from "framer-motion";

export default function VideoScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // We can't use useTransform directly for currentTime because video.duration is dynamic
    // Instead, we'll use useMotionValueEvent to update currentTime on scroll.
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const video = videoRef.current;
        if (video && video.duration) {
            video.currentTime = latest * video.duration;
        }
    });

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const handleCanPlay = () => {
            setIsLoaded(true);
            // Ensure initial frame matches scroll position
            video.currentTime = scrollYProgress.get() * video.duration;
        };

        video.addEventListener("canplaythrough", handleCanPlay);

        // Force Load
        video.load();

        return () => video.removeEventListener("canplaythrough", handleCanPlay);
    }, [scrollYProgress]);

    // Text Opacity Transforms (Same as KeyboardScroll)
    const opacity1 = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
    const opacity2 = useTransform(scrollYProgress, [0.15, 0.25, 0.35], [0, 1, 0]);
    const opacity3 = useTransform(scrollYProgress, [0.50, 0.60, 0.70], [0, 1, 0]);
    const opacity4 = useTransform(scrollYProgress, [0.80, 0.90, 1], [0, 1, 0]);

    const y1 = useTransform(scrollYProgress, [0, 0.15], [0, -20]);
    const y2 = useTransform(scrollYProgress, [0.15, 0.25, 0.35], [20, 0, -20]);
    const y3 = useTransform(scrollYProgress, [0.50, 0.60, 0.70], [20, 0, -20]);
    const y4 = useTransform(scrollYProgress, [0.80, 0.90, 1], [20, 0, 0]);

    return (
        <div ref={containerRef} className="h-[400vh] relative bg-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
                {/* Video Element */}
                <video
                    ref={videoRef}
                    src="/content-folder/demovid2.mp4"
                    preload="auto"
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-contain"
                />

                {/* Loading State */}
                {!isLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black z-50">
                        <div className="w-8 h-8 border-4 border-gray-800 border-t-red-600 rounded-full animate-spin mb-4" />
                        <p className="text-white font-medium tracking-tight">Loading Video...</p>
                    </div>
                )}

                {/* Text Overlays */}
                <div className="absolute inset-0 pointer-events-none flex flex-col justify-center items-center">
                    <motion.div style={{ opacity: opacity1, y: y1 }} className="absolute text-center z-10">
                        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-2">Feel the eerie!</h1>
                    </motion.div>

                    <motion.div style={{ opacity: opacity2, y: y2 }} className="absolute left-10 md:left-20 top-1/2 -translate-y-1/2 z-10 max-w-lg">
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-2">Video Scrubbing!</h2>
                        <p className="text-lg md:text-xl text-gray-200">A smooth alternative way.</p>
                    </motion.div>

                    <motion.div style={{ opacity: opacity3, y: y3 }} className="absolute right-10 md:right-20 top-1/2 -translate-y-1/2 z-10 text-right max-w-lg">
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-2">Single Asset</h2>
                        <p className="text-lg md:text-xl text-gray-200">Instead of 174 images.</p>
                    </motion.div>

                    <motion.div style={{ opacity: opacity4, y: y4 }} className="absolute text-center z-10 bottom-20">
                        <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6">Test the Feel</h2>
                        <p className="text-xl text-gray-200 mb-6">Scroll to compare smoothness.</p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
