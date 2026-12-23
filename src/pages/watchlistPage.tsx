import { useState } from "react";
import { ShowCard } from "../components/ShowCard";
import type { Series, Episode, MediaType, WatchStatus} from "../types/watchlist";
import { SearchBar } from "../components/SearchBar";

type WatchListPageProps = {
    seriesList: Series[];
    episodeList: Episode[];
    onSelectSeries: (id: string) => void;
};

export function WatchListPage({ seriesList, episodeList, onSelectSeries }: WatchListPageProps) {
    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState<MediaType | "All">("All");
    const [statusFilter, setStatusFilter] = useState<WatchStatus | "All">("All");

    const filteredSeries = seriesList.filter((series) => {
        const matchesSearch = series.title.toLowerCase().includes(search.toLowerCase());
        const matchesType = typeFilter === "All" || series.type === typeFilter;
        const matchesStatus = statusFilter === "All" || series.status === statusFilter;

        return matchesSearch && matchesType && matchesStatus;
    });

    return (
        <div className="flex flex-col gap-3">
            <SearchBar value={search} onChange={setSearch}/>

            <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as MediaType | "All")}
                className="rounded-lg bg-surface px-3 py-2 text-text"
            >
                <option value="All">All Types</option>
                <option value="Movie">Movie</option>
                <option value="TV Series">TV Series</option>
            </select>
            <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as WatchStatus | "All")}
                className="rounded-lg bg-surface px-3 py-2 text-text"
            >
                <option value="All">All Status</option>
                <option value="Plan to Watch">Plan to Watch</option>
                <option value="Watching">Watching</option>
                <option value="Completed">Completed</option>
            </select>

            {filteredSeries.length === 0 && <p className="text-muted">No shows found.</p>}
            {filteredSeries.map((series) => (
                <ShowCard 
                key={series.id} 
                series={series} 
                episodes={episodeList.filter((ep) => ep.seriesId === series.id)} 
                onClick={() => onSelectSeries(series.id)}
                />
            ))}
        </div>
    );
}

