import { useState } from "react";
import { ShowCard } from "../components/ShowCard";
import type {Series, Episode} from "../types/watchlist";
import { SearchBar } from "../components/SearchBar";

type WatchListPageProps = {
    seriesList: Series[];
    episodeList: Episode[];
};

export function WatchListPage({ seriesList, episodeList }: WatchListPageProps) {
    const [search, setSearch] = useState("");

    const filteredSeries = seriesList.filter((series) =>
        series.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="flex flex-col gap-3">
            <SearchBar value={search} onChange={setSearch}/>
            {filteredSeries.length === 0 && <p className="text-muted">No shows found.</p>}
            {filteredSeries.map((series) => (
                <ShowCard 
                key={series.id} 
                series={series} 
                episodes={episodeList.filter((ep) => ep.seriesId === series.id)} 
                />
            ))}
        </div>
    );
}

