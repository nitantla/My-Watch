import type { Series, Episode } from "../types/watchlist";
import { getProgress, getStatus, formatDuration } from "../utils/progress";
import { ProgressBar } from "./ProgressBar";
import { useState } from "react";

type ShowCardProps = {
  series: Series;
  episodes: Episode[];
  onClick: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export function ShowCard({ series, episodes, onClick, onEdit, onDelete }: ShowCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const progress = getProgress(series, episodes);
  const status = getStatus(series, episodes);
  const totalSeasons = new Set(episodes.map((ep) => ep.season)).size;

  return (
    <div className="relative">
      <button type="button" onClick={onClick} className="flex w-full gap-4 rounded-xl bg-surface p-4 text-left text-text">
        {series.poster ? (
          <img src={series.poster} alt={series.title} className="h-24 w-16 rounded-md object-cover" />
        ) : (
          <div className="flex h-24 w-16 items-center justify-center rounded-md bg-background text-center text-xs text-muted">
            No Poster
          </div>
        )}

        <div className="flex-1">
          <h2 className="font-bold">{series.title}</h2>
          <span className="rounded-full bg-violet-950 px-2 py-0.5 text-xs">{series.type}</span>
          <p className="text-sm text-muted">
            {series.year}
            {series.genre && ` • ${series.genre}`}
          </p>
          <p className="mb-1 text-sm text-muted">
            {series.type === "TV Series"
              ? `${totalSeasons} Seasons • ${episodes.length} Episodes`
              : series.duration && formatDuration(series.duration)}
          </p>

          {status === "Watching" && progress > 0 ? (
            <ProgressBar value={progress} />
          ) : (
            <p className={`text-sm ${status === "Completed" ? "text-green-400" : "text-muted"}`}>{status}</p>
          )}
        </div>
      </button>

      <div className="absolute right-2 top-2 pr-12">
        <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Show menu" className="px-3 py-1 text-xl">
          ⋮
        </button>
        {menuOpen && (
          <div className="absolute right-0 z-10 flex w-28 flex-col rounded-lg border border-muted bg-background p-1 text-sm">
            <button type="button" className="px-2 py-1 text-left" onClick={() => { setMenuOpen(false); onEdit(); }}>
              Edit
            </button>
            <button type="button" className="px-2 py-1 text-left text-red-400" onClick={() => { setMenuOpen(false); onDelete(); }}>
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}