import { useEffect, useState } from 'react';
import './App.css'
import { seedSeries, seedEpisodes } from './data/seed';
import { WatchListPage } from './pages/WatchlistPage';
import { ShowDetailPage } from './pages/ShowDetailPage';
import { loadEpisodes } from './utils/storage';

function App() {
  const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(null);
  const [seriesList, setSeriesList] = useState(seedSeries);
  const [episodeList, setEpisodeList] = useState(loadEpisodes);

  useEffect(() => {
    localStorage.setItem("episodes", JSON.stringify(episodeList));
  }, [episodeList]);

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
