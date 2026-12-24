import type { Series } from "../types/watchlist";
import { getProgress, formatDuration } from "../utils/progress";
import { Button } from "./Button";
import { ProgressBar } from "./ProgressBar";

type MovieProgressProps = {
  movie: Series;
  onUpdate: (changes: Partial<Series>) => void;
};

export function MovieProgress({ movie, onUpdate }: MovieProgressProps) {
  const duration = movie.duration;

  if (!duration) {
    return <p className="text-sm text-muted">Duration not set.</p>;
  }

  const watched = Math.min(duration, movie.watchedMinutes ?? (movie.status === "Completed" ? duration : 0));

  return (
    <div className="flex w-full flex-col items-start gap-2">
      <div className="w-full">
        <ProgressBar value={getProgress(movie, [])} />
      </div>
      <input
        type="range"
        min={0}
        max={duration}
        value={watched}
        onChange={(e) => onUpdate({ watchedMinutes: Number(e.target.value) })}
        aria-label="Watched up to"
        className="w-full"
      />
      <p className="text-sm text-muted">Watched up to {formatDuration(watched)}</p>
      <Button onClick={() => onUpdate({ watchedMinutes: duration })}>Mark as Completed</Button>
    </div>
  );
}