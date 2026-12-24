import { useState } from "react";
import type { Episode } from "../types/watchlist";

type EpisodeListProps = {
  episodes: Episode[];
  fallbackPoster?: string;
  onToggleWatched: (id: string) => void;
  onDeleteEpisode: (id: string) => void;
  onEditEpisode: (id: string) => void;
};

export function EpisodeList({ episodes, fallbackPoster, onToggleWatched, onDeleteEpisode, onEditEpisode }: EpisodeListProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  if (episodes.length === 0) return <p className="text-muted">No episodes yet.</p>;

  return (
    <ul className="flex flex-col gap-2">
      {episodes.map((ep) => {
        const poster = ep.poster ?? fallbackPoster;
        return (
          <li key={ep.id} className="flex flex-wrap items-center gap-3 rounded-lg bg-surface px-3 py-2">
            <span className="w-6 text-muted">{ep.episodeNumber}</span>
            {poster ? (
              <img src={poster} alt="" className="h-10 w-16 rounded object-cover" />
            ) : (
              <div className="h-10 w-16 rounded bg-background" />
            )}
            <span className="min-w-24 flex-1">{ep.title}</span>
            {ep.link ? (
              <a href={ep.link} target="_blank" rel="noreferrer" aria-label="Open episode link">🔗</a>
            ) : (
              <span className="opacity-30">🔗</span>
            )}
            <span className="text-sm text-muted">{ep.platform ?? "-"}</span>
            <button
              type="button"
              onClick={() => onToggleWatched(ep.id)}
              aria-label={ep.watched ? "Mark as not watched" : "Mark as watched"}
              className={ep.watched ? "text-green-400" : "text-muted"}
            >
              {ep.watched ? "✓" : "○"}
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenuId(openMenuId === ep.id ? null : ep.id)}
                aria-label="Episode menu"
                className="px-2"
              >
                ☰
              </button>
              {openMenuId === ep.id && (
                <div className="absolute right-0 z-10 flex w-28 flex-col rounded-lg border border-muted bg-background p-1 text-sm">
                  <button
                    type="button"
                    className="px-2 py-1 text-left"
                    onClick={() => {
                      setOpenMenuId(null);
                      onEditEpisode(ep.id);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="px-2 py-1 text-left text-red-400"
                    onClick={() => {
                      setOpenMenuId(null);
                      if (window.confirm(`Delete "${ep.title}"?`)) onDeleteEpisode(ep.id);
                    }}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}