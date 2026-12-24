import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { WatchlistPage } from "./pages/WatchlistPage";
import { ShowDetailPage } from "./pages/ShowDetailPage";
import { loadEpisodes, loadSeries, saveData } from "./utils/storage";
import type { Series, Episode } from "./types/watchlist";
import { AddShowPage } from "./pages/AddShowPage";
import { EditShowPage } from "./pages/EditShowPage";
import { AddEpisodePage } from "./pages/AddEpisodePage";
import { EditEpisodePage } from "./pages/EditEpisodePage";

function App() {
  const [seriesList, setSeriesList] = useState(loadSeries);
  const [episodeList, setEpisodeList] = useState(loadEpisodes);
  const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(null);
  const [selectedSeason, setSelectedSeason] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState<"add" | "edit" | null>(null);
  const [episodeForm, setEpisodeForm] = useState<string | null>(null);
  const [editFromList, setEditFromList] = useState(false);

  const closeShowForm = () => {
    setShowForm(null);
    if (editFromList) setSelectedSeriesId(null);
    setEditFromList(false);
  };

  useEffect(() => saveData("series", seriesList), [seriesList]);
  useEffect(() => saveData("episodes", episodeList), [episodeList]);

  const selectedSeries = seriesList.find((s) => s.id === selectedSeriesId);
  const selectedEpisodes = episodeList.filter((ep) => ep.seriesId === selectedSeriesId);

  const saveShow = (show: Series) => {
    setSeriesList((prev) =>
      prev.some((s) => s.id === show.id) ? prev.map((s) => (s.id === show.id ? show : s)) : [...prev, show]
    );
    closeShowForm();
  };

  const saveEpisode = (episode: Episode) => {
    setEpisodeList((prev) =>
      prev.some((ep) => ep.id === episode.id)
        ? prev.map((ep) => (ep.id === episode.id ? episode : ep))
        : [...prev, episode]
    );
    setSelectedSeason(episode.season);
    setEpisodeForm(null);
  };

  const deleteShow = (show: Series) => {
    if (!window.confirm(`Delete "${show.title}" and its episodes?`)) return;
    setSeriesList((prev) => prev.filter((s) => s.id !== show.id));
    setEpisodeList((prev) => prev.filter((ep) => ep.seriesId !== show.id));
    setSelectedSeriesId(null);
  };

  const updateSeries = (id: string, changes: Partial<Series>) => {
    setSeriesList((prev) => prev.map((s) => (s.id === id ? { ...s, ...changes } : s)));
  };

  const toggleWatched = (id: string) => {
    setEpisodeList((prev) => prev.map((ep) => (ep.id === id ? { ...ep, watched: !ep.watched } : ep)));
  };

  const deleteEpisode = (id: string) => {
    setEpisodeList((prev) => prev.filter((ep) => ep.id !== id));
  };

  const renderView = () => {
    if (showForm === "add") {
      return <AddShowPage onSave={saveShow} onCancel={closeShowForm} />;
    }

    if (showForm === "edit" && selectedSeries) {
      return <EditShowPage series={selectedSeries} onSave={saveShow} onCancel={closeShowForm} />;
    }

    if (selectedSeries && episodeForm === "new") {
      return (
        <AddEpisodePage
          seriesId={selectedSeries.id}
          episodes={selectedEpisodes}
          defaultSeason={selectedSeason ?? 1}
          onSave={saveEpisode}
          onCancel={() => setEpisodeForm(null)}
        />
      );
    }

    const editingEpisode = selectedEpisodes.find((ep) => ep.id === episodeForm);

    if (editingEpisode) {
      return (
        <EditEpisodePage
          episode={editingEpisode}
          episodes={selectedEpisodes}
          onSave={saveEpisode}
          onCancel={() => setEpisodeForm(null)}
          onDelete={() => {
            deleteEpisode(editingEpisode.id);
            setEpisodeForm(null);
          }}
        />
      );
    }

    if (selectedSeries) {
      return (
        <ShowDetailPage
          series={selectedSeries}
          episodes={selectedEpisodes}
          selectedSeason={selectedSeason}
          onSelectSeason={setSelectedSeason}
          onBack={() => setSelectedSeriesId(null)}
          onEdit={() => setShowForm("edit")}
          onDelete={() => deleteShow(selectedSeries)}
          onAddEpisode={() => setEpisodeForm("new")}
          onEditEpisode={setEpisodeForm}
          onToggleWatched={toggleWatched}
          onDeleteEpisode={deleteEpisode}
          onUpdateSeries={updateSeries}
        />
      );
    }

    return (
      <>
        <Navbar search={search} onSearch={setSearch} onAddNew={() => setShowForm("add")} />
        <WatchlistPage
          seriesList={seriesList}
          episodeList={episodeList}
          search={search}
          onSelectSeries={(id) => {
            setSelectedSeriesId(id);
            setSelectedSeason(null);
          }}
          onEditSeries={(id) => {
            setSelectedSeriesId(id);
            setEditFromList(true);
            setShowForm("edit");
          }}
          onDeleteSeries={deleteShow}
        />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-background p-4 text-text">
      <div className="mx-auto flex max-w-4xl flex-col gap-4">{renderView()}</div>
    </div>
  );
}

export default App;