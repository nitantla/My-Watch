import { PageHeader } from "../components/PageHeader";
import { ShowForm } from "../components/ShowForm";
import type { Series } from "../types/watchlist";

type Props = { series: Series; onSave: (series: Series) => void; onCancel: () => void };

export function EditShowPage({ series, onSave, onCancel }: Props) {
  return (
    <>
      <PageHeader title="Edit Show / Movie" onBack={onCancel} />
      <ShowForm initial={series} onSave={onSave} onCancel={onCancel} />
    </>
  );
}