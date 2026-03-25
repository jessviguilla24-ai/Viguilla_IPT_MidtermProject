import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Reflection from './components/Reflection';
import ScrollProgress from './components/ScrollProgress';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <ScrollProgress />
        <Navbar />
        <Home />
        <Skills />
        <Projects />
        <Reflection />
      </div>
    </BrowserRouter>
  );
}

export default App;
