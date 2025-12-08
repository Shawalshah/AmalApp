import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Features from '../components/Features';
import Interface from '../components/Interface';
import FAQ from '../components/FAQ';
import DownloadBanner from '../components/DownloadBanner';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <About />
      <Features />
      <Interface />
      <FAQ />
      <DownloadBanner />
    </div>
  );
};

export default Home;
