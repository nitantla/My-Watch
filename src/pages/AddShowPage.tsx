import { PageHeader } from "../components/PageHeader";
import { ShowForm } from "../components/ShowForm";
import type { Series } from "../types/watchlist";

type Props = { onSave: (series: Series) => void; onCancel: () => void };

export function AddShowPage({ onSave, onCancel }: Props) {
  return (
    <>
      <PageHeader title="Add New Show / Movie" onBack={onCancel} />
      <ShowForm onSave={onSave} onCancel={onCancel} />
    </>
  );
}