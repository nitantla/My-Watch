import { Button } from "../components/Button";
import { PageHeader } from "../components/PageHeader";
import { EpisodeForm } from "../components/EpisodeForm";
import type { Episode } from "../types/watchlist";

type Props = {
  episode: Episode;
  episodes: Episode[];
  onSave: (episode: Episode) => void;
  onCancel: () => void;
  onDelete: () => void;
};

export function EditEpisodePage({ episode, episodes, onSave, onCancel, onDelete }: Props) {
  return (
    <>
      <PageHeader title="Edit Episode" onBack={onCancel}>
        <Button
          tone="danger"
          onClick={() => {
            if (window.confirm(`Delete "${episode.title}"?`)) onDelete();
          }}
        >
          Delete
        </Button>
      </PageHeader>
      <EpisodeForm
        seriesId={episode.seriesId}
        initial={episode}
        episodes={episodes}
        defaultSeason={episode.season}
        onSave={onSave}
        onCancel={onCancel}
      />
    </>
  );
}