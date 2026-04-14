import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import {Home} from './pages/Home';
import About from './pages/about';

function App() {

  return (
    /* 
      APP LAYOUT
      -navigation (home, about, contact) [x]
      -main body top 100 movies this week 
        - dropdown menu
          - sort by: top rated, A-Z, Z-A, most recent, least recent
          - group by: genre, streaming service
        - connect to tableau button
      - footer (navigation links + created by me + resources)
    */ 
    <>
      <Navbar
        title="App"
        links={[
          {label: "Home", href: "/"},
          {label: "About", href: "/about"},
          {label: "Contact", href: "https://gwenstew.github.io"}
        ]}
      />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  )
}

export default App
