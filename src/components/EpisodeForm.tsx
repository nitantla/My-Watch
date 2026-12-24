import { useState } from "react";
import type { SyntheticEvent } from "react";
import type { Episode } from "../types/watchlist";
import { Button } from "./Button";
import { PosterInput } from "./PosterInput";

type EpisodeFormProps = {
  seriesId: string;
  initial?: Episode;
  episodes: Episode[];
  defaultSeason: number;
  onSave: (episode: Episode) => void;
  onCancel: () => void;
};

const field = "w-full rounded-lg bg-background px-3 py-2";

export function EpisodeForm({ seriesId, initial, episodes, defaultSeason, onSave, onCancel }: EpisodeFormProps) {
  const nextNumber = Math.max(0, ...episodes.filter((ep) => ep.season === defaultSeason).map((ep) => ep.episodeNumber)) + 1;

  const [season, setSeason] = useState(String(initial?.season ?? defaultSeason));
  const [number, setNumber] = useState(String(initial?.episodeNumber ?? nextNumber));
  const [title, setTitle] = useState(initial?.title ?? "");
  const [link, setLink] = useState(initial?.link ?? "");
  const [platform, setPlatform] = useState(initial?.platform ?? "YouTube");
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [watched, setWatched] = useState(initial?.watched ?? false);
  const [poster, setPoster] = useState(initial?.poster);
  const [error, setError] = useState("");

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    if (Number(season) <= 0 || Number(number) <= 0) return setError("Season and episode number must be greater than 0.");
    if (!title.trim()) return setError("Title is required.");
    if (link && !/^https?:\/\//i.test(link)) return setError("Link must start with http:// or https://");

    const duplicate = episodes.some(
      (ep) => ep.id !== initial?.id && ep.season === Number(season) && ep.episodeNumber === Number(number)
    );
    if (duplicate) return setError("This episode number already exists in that season.");

    onSave({
      id: initial?.id ?? crypto.randomUUID(),
      seriesId,
      season: Number(season),
      episodeNumber: Number(number),
      title: title.trim(),
      link: link.trim() || undefined,
      platform,
      notes: notes.trim() || undefined,
      watched,
      poster,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 rounded-xl bg-surface p-4">
      <PosterInput value={poster} onChange={setPoster} />
      <label>Season *
        <input type="number" min={1} value={season} onChange={(e) => setSeason(e.target.value)} className={field} />
      </label>
      <label>Episode Number *
        <input type="number" min={1} value={number} onChange={(e) => setNumber(e.target.value)} className={field} />
      </label>
      <label>Episode Title *
        <input value={title} onChange={(e) => setTitle(e.target.value)} className={field} />
      </label>
      <label>Link
        <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://..." className={field} />
      </label>
      <label>Platform
        <select value={platform} onChange={(e) => setPlatform(e.target.value)} className={field}>
          <option value="YouTube">YouTube</option>
          <option value="Netflix">Netflix</option>
          <option value="Others">Others</option>
        </select>
      </label>
      <label>Notes
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className={field} />
      </label>

      <div className="flex gap-4">
        <label><input type="radio" checked={!watched} onChange={() => setWatched(false)} /> Not Watched</label>
        <label><input type="radio" checked={watched} onChange={() => setWatched(true)} /> Watched</label>
      </div>

      {error && <p className="text-red-400">{error}</p>}

      <div className="flex justify-end gap-2">
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="submit" tone="primary">{initial ? "Save Changes" : "Save Episode"}</Button>
      </div>
    </form>
  );
}