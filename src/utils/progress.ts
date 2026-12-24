import type { Series, Episode, WatchStatus } from "../types/watchlist";

function toPercent(done: number, total: number): number {
    if (total === 0 || done <= 0) return 0;
    if (done >= total) return 100;
    return Math.min(99, Math.max(1, Math.round((done / total) * 100)));
}

export function getProgress(series: Series, episodes: Episode[]): number {
    if (series.type === "Movie") {
        const completed = series.status === "Completed";
        if (!series.duration) return completed ? 100 : 0;
        const minutes = series.watchedMinutes ?? (completed ? series.duration : 0);
        return toPercent(minutes, series.duration);
    }
    return toPercent(episodes.filter((ep) => ep.watched).length, episodes.length);
}

export function getStatus(series: Series, episodes:Episode[]): WatchStatus {
    if (series.type === "Movie" && !series.duration) return series.status;
    const progress = getProgress(series, episodes);
    if (progress === 0) return "Plan to Watch";
    if (progress === 100) return "Completed";
    return "Watching";
}

export function formatDuration(minutes: number): string {
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m`; 
}