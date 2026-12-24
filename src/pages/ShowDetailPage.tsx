import { Button } from "../components/Button";
import { EpisodeList } from "../components/EpisodeList";
import { ProgressBar } from "../components/ProgressBar";
import { getProgress, formatDuration } from "../utils/progress";
import type { Series, Episode } from "../types/watchlist";
import { MovieProgress } from "../components/MovieProgress";

type ShowDetailPageProps = {
  series: Series;
  episodes: Episode[];
  onBack: () => void;
  onToggleWatched: (id: string) => void;
  onDeleteEpisode: (id: string) => void;
  onUpdateSeries: (id: string, changes: Partial<Series>) => void;
  selectedSeason: number | null;
  onSelectSeason: (season: number) => void;
  onEdit: () => void;
  onDelete: () => void;
  onAddEpisode: () => void;
  onEditEpisode: (id: string) => void;
};

export function ShowDetailPage({ series, episodes, onBack, onToggleWatched, onDeleteEpisode, onUpdateSeries, selectedSeason, onSelectSeason, onEdit, onDelete, onAddEpisode, onEditEpisode }: ShowDetailPageProps) {

  const seasons = [...new Set(episodes.map((ep) => ep.season))].sort((a, b) => a - b);
  const activeSeason = selectedSeason !== null && seasons.includes(selectedSeason) ? selectedSeason : seasons[0];
  const seasonEpisodes = episodes
    .filter((ep) => ep.season === activeSeason)
    .sort((a, b) => a.episodeNumber - b.episodeNumber);

  const progress = getProgress(series, episodes);
  const watchedCount = episodes.filter((ep) => ep.watched).length;
  const duration = series.duration;

    return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Button onClick={onBack}>← Back</Button>
        <h1 className="text-xl font-bold">{series.title}</h1>
        <div className="ml-auto flex gap-2">
          <Button onClick={onEdit}>Edit</Button>
          <Button tone="danger" onClick={onDelete}>Delete</Button>
        </div>
      </div>

      <section className="grid gap-4 rounded-xl bg-surface p-4 md:grid-cols-[12rem_1fr] md:gap-x-6">
        {/* baris 1, kolom kiri */}
        {series.poster ? (
          <img src={series.poster} alt={series.title} className="h-72 w-48 rounded-lg object-cover" />
        ) : (
          <div className="flex h-72 w-48 items-center justify-center rounded-lg bg-background text-muted">
            No Poster
          </div>
        )}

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

        <div className="self-center">
          {series.type === "TV Series" && seasons.length > 0 && (
            <select
              value={activeSeason}
              onChange={(e) => onSelectSeason(Number(e.target.value))}
              className="w-48 rounded-lg bg-background px-3 py-2"
            >
              {seasons.map((season) => (
                <option key={season} value={season}>Season {season}</option>
              ))}
            </select>
          )}
        </div>

        <div className="self-center">
          {series.type === "TV Series" ? (
            <>
              <ProgressBar value={progress} />
              <p className="text-sm text-muted">{watchedCount}/{episodes.length} episodes watched</p>
            </>
          ) : (
            <MovieProgress movie={series} onUpdate={(changes) => onUpdateSeries(series.id, changes)} />
          )}
        </div>
      </section>

      {series.type === "TV Series" && (
        <section className="rounded-xl bg-surface p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-bold">Episodes</h3>
            <Button tone="primary" onClick={onAddEpisode}>+ Add Episode</Button>
          </div>
          <EpisodeList
            episodes={seasonEpisodes}
            fallbackPoster={series.poster}
            onToggleWatched={onToggleWatched}
            onDeleteEpisode={onDeleteEpisode}
            onEditEpisode={onEditEpisode}
          />
        </section>
      )}
    </div>
  );
}