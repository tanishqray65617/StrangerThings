"use client";

import FandomHero from "@/components/fandom/FandomHero";
import Storyline from "@/components/fandom/Storyline";
import Bosses from "@/components/fandom/Bosses";
import CharacterArchive from "@/components/fandom/CharacterArchive";

export default function FandomPage() {
    return (
        <main className="relative bg-black min-h-screen">
            {/* Hero Section with Video Background */}
            <FandomHero />

            {/* Narrative Storyline Walkthrough */}
            <Storyline />

            {/* Bosses Showcase */}
            <Bosses />

            {/* Meet the Party - 12 Playable Characters */}
            <CharacterArchive />
        </main>
    );
}
