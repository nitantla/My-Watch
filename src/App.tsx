import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { WatchlistPage } from "./pages/WatchlistPage";
import { ShowDetailPage } from "./pages/ShowDetailPage";
import { loadEpisodes, loadSeries } from "./utils/storage";
import type { Series } from "./types/watchlist";

function App() {
  const [seriesList, setSeriesList] = useState(loadSeries);
  const [episodeList, setEpisodeList] = useState(loadEpisodes);
  const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("series", JSON.stringify(seriesList));
  }, [seriesList]);

  useEffect(() => {
    localStorage.setItem("episodes", JSON.stringify(episodeList));
  }, [episodeList]);

  const selectedSeries = seriesList.find((s) => s.id === selectedSeriesId);

  const toggleWatched = (id: string) => {
    setEpisodeList((prev) => prev.map((ep) => (ep.id === id ? { ...ep, watched: !ep.watched } : ep)));
  };

  const deleteEpisode = (id: string) => {
    setEpisodeList((prev) => prev.filter((ep) => ep.id !== id));
  };

  const updateSeries = (id: string, changes: Partial<Series>) => {
  setSeriesList((prev) => prev.map((s) => (s.id === id ? { ...s, ...changes } : s)));
  };

  return (
    <div className="min-h-screen bg-background p-4 text-text">
      <div className="mx-auto flex max-w-4xl flex-col gap-4">
        {selectedSeries ? (
          <ShowDetailPage
            series={selectedSeries}
            episodes={episodeList.filter((ep) => ep.seriesId === selectedSeries.id)}
            onBack={() => setSelectedSeriesId(null)}
            onToggleWatched={toggleWatched}
            onDeleteEpisode={deleteEpisode}
            onUpdateSeries={updateSeries}
          />
        ) : (
          <>
            <Navbar
              search={search}
              onSearch={setSearch}
              onAddNew={() => alert("Form tambah show kita buat di langkah berikutnya")}
            />
            <WatchlistPage
              seriesList={seriesList}
              episodeList={episodeList}
              search={search}
              onSelectSeries={setSelectedSeriesId}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default App;