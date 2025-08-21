import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homes from './components/Homes';
import About from './components/About';
import Contact from './components/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Homes />} />
        <Route path='/About' element={<About />} />
        <Route path='/Contact' element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
