import './App.css'
import { seedSeries } from './data/seed';
import { WatchListPage } from './pages/WatchlistPage';

function App() {
  return (
    <div className="min-h-screen bg-background p-4 text-text">
      <WatchListPage seriesList={seedSeries}/>
    </div>
  );
}

export default App
