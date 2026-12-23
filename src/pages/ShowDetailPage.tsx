import { Button } from "../components/Button";
import type { Series } from "../types/watchlist";

type ShowDetailPageProps = {
    series: Series;
    onBack: () => void;
}

export function ShowDetailPage({ series, onBack }: ShowDetailPageProps) {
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
        </div>
    );
}