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
            <h2 className="text-xl font-bold">{series.title}</h2>
        </div>
    );
}