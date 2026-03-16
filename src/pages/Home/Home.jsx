import React from 'react';
import Header from '../../components/Header/Header';
import Hero from '../../components/Hero/Hero';
import About from '../../components/About/About';
import HowItWorks from '../../components/HowItWorks/HowItWorks';
import Reviews from '../../components/Reviews/Reviews';
import homeBg from '../../assets/header-bg.png';
import './Home.scss';

const Home = () => {
  return (
    <div className="home-page">
      <div className="home-hero" style={{ backgroundImage: `url(${homeBg})` }}>
        <Header />
        <Hero />
      </div>
      <About />
      <HowItWorks />
      <Reviews />
    </div>
  );
};

export default Home;