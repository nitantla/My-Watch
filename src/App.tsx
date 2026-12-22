import './App.css'
import { Button } from './components/Button';
import { ShowCard } from './components/ShowCard';
import { seedEpisodes, seedSeries } from './data/seed';

function App() {
  return (
    <div className="div">
      <ShowCard series={seedSeries[0]} episode={seedEpisodes[0]}/>
      <Button>hiii
      </Button>
    </div>
  );
}

export default App
