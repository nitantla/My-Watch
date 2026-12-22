import type { Series, Episode } from "../types/watchlist";

type ShowCardProps = {
    series: Series;
    episode: Episode;
};

export function ShowCard({ series, }: ShowCardProps) {
    return (
        <div className="flex gap-4 rounded-xl bg-background p-4 text-text">
            {series.poster ? (
                <img src={series.poster} alt={series.title} className="h-24 w-16 rounded-md object-cover"/>
            ): (
                <div className="flex h24 w-16 items-center justify-center rounded-md bg-background text-center text-xs text-muted">
                    No Poster
                </div>
            )}

            <div>
                <h2 className="font-bold">{series.title}</h2>
                <span className="rounded-full bg-violet-950 px-2 py-0.5 text-xs text-text">{series.type}</span>
                <p className="text-sm text-muted">
                    {series.year}
                    {series.genre && `• ${series.genre}`}
                </p>
                <p className="text-sm">{series.status}</p>
            </div>
        </div>
    );
}