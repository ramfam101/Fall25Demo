import HomeScreen from './pages/HomeScreen';
import Second from './pages/Second';
import Third from './pages/Third';
import React from 'react';
import { BrowserRouter, Routes, Route,  } from "react-router-dom";
import './App.css';
import FourthPage from './pages/Fourth';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<HomeScreen/>}/>
        <Route path="Second" element={<Second/>}/>
        <Route path="Third" element={<Third/>}/>
        <Route path="Fourth" element={<FourthPage/>}/>
      </Routes>
    </BrowserRouter>
    // <HomeScreen/>
  );
}

export default App;
