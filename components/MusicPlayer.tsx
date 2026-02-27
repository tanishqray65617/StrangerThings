"use client";

import { useEffect, useRef } from "react";
import { useMusic } from "@/context/MusicContext";

export default function MusicPlayer() {
    const audioRef = useRef<HTMLAudioElement>(null);
    const { isPlaying } = useMusic();

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = 0.4;
            if (isPlaying) {
                const playPromise = audioRef.current.play();
                if (playPromise !== undefined) {
                    playPromise.catch(() => {
                        // isPlaying might be true but autoplay blocked
                        // We rely on the toggle in navbar to re-trigger play
                    });
                }
            } else {
                audioRef.current.pause();
            }
        }
    }, [isPlaying]);

    return (
        <audio ref={audioRef} src="/content-folder/st.mp3" loop />
    );
}
