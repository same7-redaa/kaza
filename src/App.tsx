import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import CarRental from './pages/CarRental';
import Limousine from './pages/Limousine';
import Tours from './pages/Tours';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="car-rental" element={<CarRental />} />
          <Route path="limousine" element={<Limousine />} />
          <Route path="tours" element={<Tours />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
