import { useEffect, useState } from 'react';
import './App.css'
import { WatchListPage } from './pages/WatchlistPage';
import { ShowDetailPage } from './pages/ShowDetailPage';
import { loadEpisodes, loadSeries } from './utils/storage';

function App() {
  const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(null);
  const [seriesList, setSeriesList] = useState(loadSeries);
  const [episodeList, setEpisodeList] = useState(loadEpisodes);

  useEffect(() => {
    localStorage.setItem("episodes", JSON.stringify(episodeList));
  }, [episodeList]);

  useEffect(() => {
    localStorage.setItem("series", JSON.stringify(seriesList));
  }, [seriesList]);

  const toggleWatched = (episodeId: string) => {
    setEpisodeList((prev) =>
      prev.map((ep) =>
        ep.id === episodeId ? { ...ep, watched: !ep.watched } : ep
      )
    );
  };
  const selectedSeries = seriesList.find((series) => series.id === selectedSeriesId);
  return (
    <div>
      <h1 className='bg-background font-bold p-4 text-text text-left'>My Watchlist</h1>
      <div className="min-h-screen bg-background p-4 text-text">
        {selectedSeries ? (
          <ShowDetailPage 
            series={selectedSeries} 
            episodes={episodeList.filter((ep) => ep.seriesId === selectedSeries.id)}
            onBack={() => setSelectedSeriesId(null)} 
            onToggleWatched = {toggleWatched}
          />
        ) : (
          <WatchListPage 
            seriesList={seriesList} 
            episodeList={episodeList} 
            onSelectSeries={setSelectedSeriesId}
            />
        )}
      </div>
    </div>
  );
}

export default App
