import { useState } from "react";
import { Button } from "../components/Button";
import { EpisodeList } from "../components/EpisodeList";
import { ProgressBar } from "../components/ProgressBar";
import { getProgress, formatDuration } from "../utils/progress";
import type { Series, Episode } from "../types/watchlist";

type ShowDetailPageProps = {
  series: Series;
  episodes: Episode[];
  onBack: () => void;
  onToggleWatched: (id: string) => void;
  onDeleteEpisode: (id: string) => void;
  onUpdateMinutes: (seriesId: string, minutes: number) => void;
};

export function ShowDetailPage({ series, episodes, onBack, onToggleWatched, onDeleteEpisode, onUpdateMinutes }: ShowDetailPageProps) {
  const [selectedSeason, setSelectedSeason] = useState<number | null>(null);

  const seasons = [...new Set(episodes.map((ep) => ep.season))].sort((a, b) => a - b);
  const activeSeason = selectedSeason !== null && seasons.includes(selectedSeason) ? selectedSeason : seasons[0];
  const seasonEpisodes = episodes
    .filter((ep) => ep.season === activeSeason)
    .sort((a, b) => a.episodeNumber - b.episodeNumber);

  const progress = getProgress(series, episodes);
  const watchedCount = episodes.filter((ep) => ep.watched).length;
  const duration = series.duration;
  const watchedMinutes = series.watchedMinutes ?? (series.status === "Completed" ? (duration ?? 0) : 0);

    return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Button onClick={onBack}>← Back</Button>
        <h1 className="text-xl font-bold">{series.title}</h1>
      </div>

            {/* Kotak 1: poster dan detail */}
      <section className="grid gap-4 rounded-xl bg-surface p-4 md:grid-cols-[12rem_1fr] md:gap-x-6">
        {/* baris 1, kolom kiri */}
        {series.poster ? (
          <img src={series.poster} alt={series.title} className="h-72 w-48 rounded-lg object-cover" />
        ) : (
          <div className="flex h-72 w-48 items-center justify-center rounded-lg bg-background text-muted">
            No Poster
          </div>
        )}

        {/* baris 1, kolom kanan */}
        <div className="flex flex-col items-start gap-3">
          <h2 className="text-2xl font-bold">{series.title}</h2>
          <span className="rounded-full bg-violet-950 px-2 py-0.5 text-xs">{series.type}</span>
          <p className="text-muted">
            {series.year}
            {series.genre && ` • ${series.genre}`}
            {duration && ` • ${formatDuration(duration)}`}
          </p>
          {series.description && <p>{series.description}</p>}
        </div>

        {/* baris 2, kolom kiri */}
        <div className="self-center">
          {series.type === "TV Series" && seasons.length > 0 && (
            <select
              value={activeSeason}
              onChange={(e) => setSelectedSeason(Number(e.target.value))}
              className="w-48 rounded-lg bg-background px-3 py-2"
            >
              {seasons.map((season) => (
                <option key={season} value={season}>Season {season}</option>
              ))}
            </select>
          )}
        </div>

        {/* baris 2, kolom kanan */}
        <div className="self-center">
          <ProgressBar value={progress} />
          {series.type === "TV Series" ? (
            <p className="text-sm text-muted">{watchedCount}/{episodes.length} episodes watched</p>
          ) : duration ? (
            <label className="flex items-center gap-2 text-sm text-muted">
              Watched
              <input
                type="number"
                min={0}
                max={duration}
                value={watchedMinutes}
                onChange={(e) =>
                  onUpdateMinutes(series.id, Math.min(duration, Math.max(0, Number(e.target.value))))
                }
                className="w-20 rounded bg-background px-2 py-1 text-text"
              />
              of {duration} minutes
            </label>
          ) : null}
        </div>
      </section>

      {/* Kotak 2: episode */}
      {series.type === "TV Series" && (
        <section className="rounded-xl bg-surface p-4">
          <h3 className="mb-3 font-bold">Episodes</h3>
          <EpisodeList
            episodes={seasonEpisodes}
            fallbackPoster={series.poster}
            onToggleWatched={onToggleWatched}
            onDeleteEpisode={onDeleteEpisode}
          />
        </section>
      )}
    </div>
  );
}