import { ShowCard } from "../components/ShowCard";
import type {Series, Episode} from "../types/watchlist";

type WatchListPageProps = {
    seriesList: Series[];
    episodeList: Episode[];
};

export function WatchListPage({ seriesList, episodeList }: WatchListPageProps) {
    return (
        <div className="flex flex-col gap-3">
            {seriesList.map((series) => (
                <ShowCard 
                key={series.id} 
                series={series} 
                episodes={episodeList.filter((ep) => ep.seriesId === series.id)} 
                />
            ))}
        </div>
    );
}

