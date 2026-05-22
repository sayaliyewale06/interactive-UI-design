import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrendyPlants from './components/TrendyPlants';
import TopSelling from './components/TopSelling';
import CustomerReview from './components/CustomerReview';
import BestO2 from './components/BestO2';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <div className="top-bg-section">
        <Navbar />
        <Hero />
        <TrendyPlants />
      </div>
      <TopSelling />
      <CustomerReview />
      <BestO2 />
      <Footer />
    </>
  );
}

export default App;
