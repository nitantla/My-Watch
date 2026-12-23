import './App.css'
import { seedSeries, seedEpisodes } from './data/seed';
import { WatchListPage } from './pages/WatchlistPage';

function App() {
  return (
    <div>
      <h1 className='bg-background font-bold p-4 text-text text-left'>My Watchlist</h1>
      <div className="min-h-screen bg-background p-4 text-text">
        <WatchListPage seriesList={seedSeries} episodeList={seedEpisodes}/>
      </div>
    </div>
  );
}

export default App
