"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface MusicContextType {
    isPlaying: boolean;
    toggleMusic: () => void;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export function MusicProvider({ children }: { children: React.ReactNode }) {
    const [isPlaying, setIsPlaying] = useState(true);

    useEffect(() => {
        const savedPref = localStorage.getItem("music-playing");
        if (savedPref !== null) {
            setIsPlaying(savedPref === "true");
        }
    }, []);

    const toggleMusic = () => {
        const nextState = !isPlaying;
        setIsPlaying(nextState);
        localStorage.setItem("music-playing", String(nextState));
    };

    return (
        <MusicContext.Provider value={{ isPlaying, toggleMusic }}>
            {children}
        </MusicContext.Provider>
    );
}

export function useMusic() {
    const context = useContext(MusicContext);
    if (context === undefined) {
        throw new Error("useMusic must be used within a MusicProvider");
    }
    return context;
}
