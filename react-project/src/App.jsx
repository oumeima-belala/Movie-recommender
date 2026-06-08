import './App.css'
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Header from "./components/Header.jsx";
import Watchlist from "./components/Watchlist.jsx";
import Add from "./components/Add.jsx";
import Watched from "./components/Watched.jsx";
import Home from "./components/home.jsx";
import MovieDetail from "./components/MovieDetail.jsx";
import ContextProvider from "./context/GlobalContext.jsx";
function App() {
  return (
    <Router>
        <ContextProvider>
            <Header />
            <Routes>

               <Route path="/watchlist"  element={<Watchlist />} />
               <Route path="/watched" element={<Watched />} />
               <Route path="/add" element={<Add/>} />
               <Route path="/movie/:imdbID" element={<MovieDetail />} />
               <Route path="/" element={<Home />} />
            </Routes>
        </ContextProvider>
    </Router>
  )
}

export default App
