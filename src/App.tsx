import { useState } from 'react';
import './App.css'
import { seedSeries, seedEpisodes } from './data/seed';
import { WatchListPage } from './pages/WatchlistPage';
import { ShowDetailPage } from './pages/ShowDetailPage';

function App() {
  const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(null);

  const selectedSeries = seedSeries.find((series) => series.id === selectedSeriesId);
  return (
    <div>
      <h1 className='bg-background font-bold p-4 text-text text-left'>My Watchlist</h1>
      <div className="min-h-screen bg-background p-4 text-text">
        {selectedSeries ? (
          <ShowDetailPage 
            series={selectedSeries} 
            episodes={seedEpisodes.filter((ep) => ep.seriesId === selectedSeries.id)}
            onBack={() => setSelectedSeriesId(null)} />
        ) : (
          <WatchListPage 
            seriesList={seedSeries} 
            episodeList={seedEpisodes} 
            onSelectSeries={setSelectedSeriesId}
            />
        )}
      </div>
    </div>
  );
}

export default App
