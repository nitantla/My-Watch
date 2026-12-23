import { Button } from "../components/Button";
import type { Series, Episode } from "../types/watchlist";

type ShowDetailPageProps = {
    series: Series;
    episodes: Episode[];
    onBack: () => void;
    onToggleWatched: (episodeId: string) => void;
}

export function ShowDetailPage({ series, episodes, onToggleWatched, onBack }: ShowDetailPageProps) {
    return (
        <div className="flex flex-col items-start gap-3">
            <Button onClick={onBack}>← Back</Button>
            {series.poster ? (
                <img src={series.poster} alt={series.title} className="h-48 w-32 rounded-md object-cover"/>
            ): (
                <div className="flex h-48 w-32 items-center justify-center rounded-md bg-background text-center text-xs text-muted">
                    No Poster
                </div>
            )}
            <h2 className="text-xl font-bold">{series.title}</h2>
            <span className="rounded-full bg-violet-950 px-2 py-0.5 text-xs">{series.type}</span>
            <p className="text-muted">{series.year} • {series.genre}</p>
            <p>{series.description}</p>
            <p>{series.status}</p>
            {series.type === "TV Series" && (
                <div className="w-full">
                    <h3 className="mb-2 font-bold">Episode</h3>
                    {episodes.length === 0 && <p className="text-muted">No Episode yet.</p>}
                    <ul className="flex flex-col gap-2">
                        {episodes.map((ep) => (
                            <li key={ep.id} className="flex item-center gap-4 rounded-lg bg-surface px-4 py-3">
                                <span className="w-6 text-muted">{ep.episodeNumber}</span>
                                <span className="flex-1">{ep.title}</span>
                                {ep.platform && <span className="text-sm text-muted">{ep.platform}</span>}
                                <button
                                    type="button"
                                    onClick={() => onToggleWatched(ep.id)}
                                    className={`text-sm ${ep.watched ? "text-green-400" : "text-muted"}`}
                                >
                                    {ep.watched ? "✓ Watched" : "○ Not Watched"}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}