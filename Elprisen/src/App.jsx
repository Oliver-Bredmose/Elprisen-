import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate, BrowserRouter } from "react-router-dom";
import { LigeNu } from "./Components/Pages/LigeNu/LigeNu";
import { Historik } from "./Components/Pages/Historik/Historik";
import { Oversigt } from "./Components/Pages/Oversigt/Oversigt";
import { Settings } from "./Components/Settings/Settings";
import { Navbar } from "./Components/Navbar/Navbar";
import { useElpriser } from "./Hooks/UseElprisen";
import { Footer } from './Components/Footer/Footer';


function App() {
  const { priser, loading, error } = useElpriser(); 
  
  if (loading) {
    return <div>Indlæser...</div>
  }

  return (

    <Router>
      <Navbar/>
    <Routes>
  <Route path="/Settings" element={<Settings/>} />
  <Route path="/" element={<LigeNu priser={priser} />} />
  <Route path="/historik" element={<Historik />} />
  <Route path="/oversigt" element={<Oversigt priser={priser}  />} />
</Routes>
<Footer/>
</Router>
  );
}

export default App;