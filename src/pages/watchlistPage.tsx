import { useState } from "react";
import { ShowCard } from "../components/ShowCard";
import { getStatus } from "../utils/progress";
import type { Series, Episode, MediaType, WatchStatus } from "../types/watchlist";

type WatchlistPageProps = {
  seriesList: Series[];
  episodeList: Episode[];
  search: string;
  onSelectSeries: (id: string) => void;
  onEditSeries: (id: string) => void;
  onDeleteSeries: (series: Series) => void;
};

export function WatchlistPage({ seriesList, episodeList, search, onSelectSeries, onEditSeries, onDeleteSeries }: WatchlistPageProps) {
  const [typeFilter, setTypeFilter] = useState<MediaType | "All">("All");
  const [statusFilter, setStatusFilter] = useState<WatchStatus | "All">("All");

  const episodesOf = (id: string) => episodeList.filter((ep) => ep.seriesId === id);

  const filteredSeries = seriesList.filter((series) => {
    const matchesSearch = series.title.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "All" || series.type === typeFilter;
    const matchesStatus = statusFilter === "All" || getStatus(series, episodesOf(series.id)) === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold">My Watchlist</h2>
        <div className="flex gap-2">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as MediaType | "All")}
            className="rounded-lg bg-surface px-3 py-2 text-sm"
          >
            <option value="All">All Types</option>
            <option value="Movie">Movie</option>
            <option value="TV Series">TV Series</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as WatchStatus | "All")}
            className="rounded-lg bg-surface px-3 py-2 text-sm"
          >
            <option value="All">All Status</option>
            <option value="Plan to Watch">Plan to Watch</option>
            <option value="Watching">Watching</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {filteredSeries.length === 0 && <p className="text-muted">No shows found.</p>}
      {filteredSeries.map((series) => (
        <ShowCard
          key={series.id}
          series={series}
          episodes={episodesOf(series.id)}
          onClick={() => onSelectSeries(series.id)}
          onEdit={() => onEditSeries(series.id)}
          onDelete={() => onDeleteSeries(series)}
        />
      ))}
    </div>
  );
}