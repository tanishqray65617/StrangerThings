"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent } from "framer-motion";

const frameCount = 230;

export default function KeyboardScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<(HTMLImageElement | null)[]>(new Array(frameCount).fill(null));
    const [isLoaded, setIsLoaded] = useState(false);
    const [loadProgress, setLoadProgress] = useState(0);
    const lastRenderedFrame = useRef<number>(-1);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

    useEffect(() => {
        const loadedImages: (HTMLImageElement | null)[] = new Array(frameCount).fill(null);
        let loadedCount = 0;

        // Stage 1: Priority frames (1-20 and every 10th frame)
        // This allows the site to look "mostly" correct while loading
        const priorityFrames = new Set<number>();
        for (let i = 1; i <= 20; i++) priorityFrames.add(i);
        for (let i = 21; i <= frameCount; i += 10) priorityFrames.add(i);

        const loadFrame = (i: number, isPriority: boolean) => {
            return new Promise<void>((resolve) => {
                const img = new Image();
                img.src = `/video-frames/ezgif-frame-${i.toString().padStart(3, '0')}.jpg`;
                img.onload = () => {
                    loadedImages[i - 1] = img;
                    loadedCount++;
                    const progress = Math.round((loadedCount / frameCount) * 100);
                    setLoadProgress(progress);

                    // Update state with new image
                    setImages([...loadedImages]);

                    // If all priority frames are loaded, we can mark as "isLoaded"
                    if (isPriority) {
                        const allPriorityLoaded = Array.from(priorityFrames).every(pf => loadedImages[pf - 1] !== null);
                        if (allPriorityLoaded) {
                            setIsLoaded(true);
                        }
                    }
                    resolve();
                };
                img.onerror = () => {
                    loadedCount++;
                    resolve();
                };
            });
        };

        const startLoading = async () => {
            // Load priority frames first
            const priorityArray = Array.from(priorityFrames);
            await Promise.all(priorityArray.map(i => loadFrame(i, true)));

            // Stage 2: Load the rest in chunks to avoid blocking
            const remainingFrames = [];
            for (let i = 1; i <= frameCount; i++) {
                if (!priorityFrames.has(i)) remainingFrames.push(i);
            }

            // Load in chunks of 5
            for (let i = 0; i < remainingFrames.length; i += 5) {
                const chunk = remainingFrames.slice(i, i + 5);
                await Promise.all(chunk.map(f => loadFrame(f, false)));
            }
        };

        startLoading();
    }, []);

    const renderFrame = (index: number) => {
        const roundedIndex = Math.round(index);
        if (roundedIndex === lastRenderedFrame.current) return;

        const canvas = canvasRef.current;
        const imageIndex = roundedIndex - 1;

        // Find closest available image if current one isn't loaded yet
        let img = images[imageIndex];
        if (!img) {
            // Search nearby
            for (let offset = 1; offset < 20; offset++) {
                if (images[imageIndex - offset]) {
                    img = images[imageIndex - offset];
                    break;
                }
                if (images[imageIndex + offset]) {
                    img = images[imageIndex + offset];
                    break;
                }
            }
        }

        if (!canvas || !img) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        lastRenderedFrame.current = roundedIndex;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const containScale = Math.min(canvas.width / img.width, canvas.height / img.height);
        const w = img.width * containScale;
        const h = img.height * containScale;
        const x = (canvas.width - w) / 2;
        const y = (canvas.height - h) / 2;

        ctx.drawImage(img, x, y, w, h);
    };

    useMotionValueEvent(frameIndex, "change", (latest) => {
        if (isLoaded) {
            requestAnimationFrame(() => renderFrame(latest));
        }
    });

    useEffect(() => {
        if (!isLoaded) return;

        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                // Force re-render on resize
                lastRenderedFrame.current = -1;
                renderFrame(frameIndex.get());
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize();

        return () => window.removeEventListener("resize", handleResize);
    }, [isLoaded]);


    // Text Opacity Transforms
    // Beats: 0%, 25%, 60%, 90%
    // We want them to fade in and out.
    // 0%: [0, 0.1, 0.2] -> [1, 1, 0]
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
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {/* Canvas */}
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

                {/* Loading State */}
                {!isLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black z-50">
                        <div className="w-8 h-8 border-4 border-gray-800 border-t-red-600 rounded-full animate-spin mb-4" />
                        <p className="text-white font-medium tracking-tight">Loading Site... {loadProgress}%</p>
                    </div>
                )}

                {/* Text Overlays - Pointer events none to allow scrolling through */}
                <div className="absolute inset-0 pointer-events-none flex flex-col justify-center items-center">

                    <motion.div style={{ opacity: opacity1, y: y1 }} className="absolute text-center z-10">
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-4">
                            <span className="text-red-600">Stranger Things</span> : The Game
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 font-medium">a concept based game from Stranger Things @netflix</p>
                    </motion.div>

                    {/* 25% - Left Aligned */}
                    <motion.div style={{ opacity: opacity2, y: y2 }} className="absolute left-10 md:left-20 top-1/2 -translate-y-1/2 z-10 max-w-lg">
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-2">A game that leads you to Hawkins!</h2>
                        <p className="text-lg md:text-xl text-white uppercase tracking-widest font-bold">Launching 2027</p>
                    </motion.div>

                    {/* 60% - Right Aligned */}
                    <motion.div style={{ opacity: opacity3, y: y3 }} className="absolute right-10 md:right-20 top-1/2 -translate-y-1/2 z-10 text-right max-w-lg">
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-2">Choose your storyline</h2>
                        <p className="text-lg md:text-xl text-gray-200">Select from a total of 11 playable characters</p>
                    </motion.div>

                    {/* 90% - Centered CTA */}
                    <motion.div style={{ opacity: opacity4, y: y4 }} className="absolute text-center z-10 bottom-20">
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-6">and beat Vecna</h2>
                        <p className="text-xl text-gray-200 mb-6 font-mono tracking-widest uppercase">Scroll back to replay.</p>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
