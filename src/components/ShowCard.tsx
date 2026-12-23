import type { Series, Episode } from "../types/watchlist";

type ShowCardProps = {
    series: Series;
    episodes: Episode[];
    onClick: () => void;
};

export function ShowCard({ series, episodes, onClick }: ShowCardProps) {
    const totalEpisodes = episodes.length;
    const watchedCount = episodes.filter((ep) => ep.watched).length;
    const totalSeason = new Set(episodes.map((ep) => ep.season)).size;
    const progress = totalEpisodes === 0 ? 0 : Math.round((watchedCount / totalEpisodes) * 100);
    return (
        <button 
        type="button"
        onClick={onClick}
        className="flex w-full gap-4 rounded-xl bg-surface p-4 text-left text-text">
            {series.poster ? (
                <img src={series.poster} alt={series.title} className="h-24 w-16 rounded-md object-cover"/>
            ): (
                <div className="flex h-24 w-16 items-center justify-center rounded-md bg-background text-center text-xs text-muted">
                    No Poster
                </div>
            )}

            <div className="flex-1">
                <h2 className="font-bold">{series.title}</h2>
                <span className="rounded-full bg-violet-950 px-2 py-0.5 text-xs text-text">{series.type}</span>
                <p className="text-sm text-muted">
                    {series.year}
                    {series.genre  && `• ${series.genre}`}
                </p>
                <p className="text-sm">{series.status}</p>

                {series.type === "TV Series" && (
                    <div>
                        <p className="text-sm">
                            {totalSeason} Season • {totalEpisodes} Episodes • {progress}%
                        </p>
                        <div className="h-2 w-full rounded-full bg-background">
                            <div className="h-2 rounded-full bg-primary" style={{ width: `${progress}%`}}></div>
                        </div>
                    </div>
                )}
            </div>
        </button>
    );
}