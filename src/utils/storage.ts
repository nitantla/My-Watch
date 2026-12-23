import type { Episode, Series  } from "../types/watchlist";
import { seedEpisodes, seedSeries } from "../data/seed";

export function loadEpisodes(): Episode[] {
    try {
        const saved = localStorage.getItem("episodes");
        return saved ? JSON.parse(saved) : seedEpisodes;
    } catch {
        return seedEpisodes;
    }
}

export function loadSeries(): Series[] {
    try {
        const savedSeries = localStorage.getItem("series");
        return savedSeries ? JSON.parse(savedSeries) : seedSeries;
    } catch {
        return seedSeries;
    }
}