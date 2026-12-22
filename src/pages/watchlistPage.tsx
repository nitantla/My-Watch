import { ShowCard } from "../components/ShowCard";
import type {Series} from "../types/watchlist";

type WatchListPageProps = {
    seriesList: Series[];
};

export function WatchListPage({ seriesList }: WatchListPageProps) {
    return (
        <div className="flex flex-col gap-3">
            {seriesList.map((series) => (
                <ShowCard key={series.id} series={series}/>
            ))}
        </div>
    );
}

