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

      <div className="flex flex-col gap-6 md:flex-row">
        <div className="flex w-48 shrink-0 flex-col gap-3">
          {series.poster ? (
            <img src={series.poster} alt={series.title} className="h-72 w-48 rounded-lg object-cover" />
          ) : (
            <div className="flex h-72 w-48 items-center justify-center rounded-lg bg-surface text-muted">No Poster</div>
          )}

          {series.type === "TV Series" && seasons.length > 0 && (
            <select
              value={activeSeason}
              onChange={(e) => setSelectedSeason(Number(e.target.value))}
              className="rounded-lg bg-surface px-3 py-2"
            >
              {seasons.map((season) => (
                <option key={season} value={season}>Season {season}</option>
              ))}
            </select>
          )}
        </div>

        <div className="flex flex-1 flex-col items-start gap-3">
          <h2 className="text-2xl font-bold">{series.title}</h2>
          <span className="rounded-full bg-violet-950 px-2 py-0.5 text-xs">{series.type}</span>
          <p className="text-muted">
            {series.year}
            {series.genre && ` • ${series.genre}`}
            {duration && ` • ${formatDuration(duration)}`}
          </p>
          {series.description && <p>{series.description}</p>}

          <div className="w-full">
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
                  className="w-20 rounded bg-surface px-2 py-1 text-text"
                />
                of {duration} minutes
              </label>
            ) : null}
          </div>

          {series.type === "TV Series" && (
            <div className="w-full">
              <h3 className="mb-2 font-bold">Episodes</h3>
              <EpisodeList
                episodes={seasonEpisodes}
                fallbackPoster={series.poster}
                onToggleWatched={onToggleWatched}
                onDeleteEpisode={onDeleteEpisode}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}