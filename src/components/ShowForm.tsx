import { useState } from "react";
import type { SyntheticEvent } from "react";
import type { Series, MediaType, WatchStatus } from "../types/watchlist";
import { getStatus } from "../utils/progress";
import { Button } from "./Button";
import { PosterInput } from "./PosterInput";

type ShowFormProps = {
  initial?: Series;
  onSave: (series: Series) => void;
  onCancel: () => void;
};

const field = "w-full rounded-lg bg-background px-3 py-2";

export function ShowForm({ initial, onSave, onCancel }: ShowFormProps) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [type, setType] = useState<MediaType>(initial?.type ?? "Movie");
  const [year, setYear] = useState(initial?.year?.toString() ?? "");
  const [genre, setGenre] = useState(initial?.genre ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [duration, setDuration] = useState(initial?.duration?.toString() ?? "");
  const [poster, setPoster] = useState(initial?.poster);
  const [status, setStatus] = useState<WatchStatus>(
    initial ? (initial.type === "Movie" ? getStatus(initial, []) : initial.status) : "Plan to Watch"
  );
  const [error, setError] = useState("");

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    if (!title.trim()) return setError("Title is required.");
    if (duration && Number(duration) <= 0) return setError("Duration must be greater than 0.");

    const minutes = type === "Movie" ? Number(duration) || undefined : undefined;
    let watchedMinutes: number | undefined;
    if (minutes) {
      const current = initial?.watchedMinutes ?? 0;
      if (status === "Completed") watchedMinutes = minutes;
      else if (status === "Plan to Watch") watchedMinutes = 0;
      else watchedMinutes = current > 0 && current < minutes ? current : 1;
    }

    onSave({
      id: initial?.id ?? crypto.randomUUID(),
      title: title.trim(),
      type,
      year: Number(year) || undefined,
      genre: genre.trim() || undefined,
      description: description.trim() || undefined,
      status,
      poster,
      duration: minutes,
      watchedMinutes,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-xl bg-surface p-4">

      <div className="flex flex-col gap-6 md:flex-row">
        <PosterInput value={poster} onChange={setPoster} />

        <div className="flex flex-1 flex-col gap-3">
          <label>Title *
            <input value={title} onChange={(e) => setTitle(e.target.value)} className={field} />
          </label>
          <label>Type *
            <select value={type} onChange={(e) => setType(e.target.value as MediaType)} className={field}>
              <option value="Movie">Movie</option>
              <option value="TV Series">TV Series</option>
            </select>
          </label>
          <label>Year
            <input type="number" value={year} onChange={(e) => setYear(e.target.value)} className={field} />
          </label>
          <label>Genre
            <input value={genre} onChange={(e) => setGenre(e.target.value)} className={field} />
          </label>

          {type === "Movie" && (
            <>
              <label>Duration (minutes)
                <input type="number" min={1} value={duration} onChange={(e) => setDuration(e.target.value)} className={field} />
              </label>
              <label>Status
                <select value={status} onChange={(e) => setStatus(e.target.value as WatchStatus)} className={field}>
                  <option value="Plan to Watch">Plan to Watch</option>
                  <option value="Watching">Watching</option>
                  <option value="Completed">Completed</option>
                </select>
              </label>
            </>
          )}

          <label>Description
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} className={field} />
          </label>
        </div>
      </div>

      {error && <p className="text-red-400">{error}</p>}

      <div className="flex justify-end gap-2">
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="submit" tone="primary">{initial ? "Save Changes" : "Save"}</Button>
      </div>
    </form>
  );
}