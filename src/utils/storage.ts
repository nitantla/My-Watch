import type { Episode  } from "../types/watchlist";
import { seedEpisodes } from "../data/seed";

export function loadEpisodes(): Episode[] {
    try {
        const saved = localStorage.getItem("episodes");
        return saved ? JSON.parse(saved) : seedEpisodes;
    } catch {
        return seedEpisodes;
    }
}