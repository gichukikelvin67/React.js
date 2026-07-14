
import './App.css';
import NavigationBar from './components/NavigationBar';
import Heading from './components/Heading';

import MovieList from './components/movieList';
function App() {
  return (
    <div className="App">
      <NavigationBar/>
      <Heading/>
      
      <MovieList/>
    </div>
  );
}

export default App;
