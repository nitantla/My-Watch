import { PageHeader } from "../components/PageHeader";
import { EpisodeForm } from "../components/EpisodeForm";
import type { Episode } from "../types/watchlist";

type Props = {
  seriesId: string;
  episodes: Episode[];
  defaultSeason: number;
  onSave: (episode: Episode) => void;
  onCancel: () => void;
};

export function AddEpisodePage(props: Props) {
  return (
    <>
      <PageHeader title="Add Episode" onBack={props.onCancel} />
      <EpisodeForm {...props} />
    </>
  );
}