import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Hero from '../../components/Hero/Hero';
import About from '../../components/About/About';
import HowItWorks from '../../components/HowItWorks/HowItWorks';
import Reviews from '../../components/Reviews/Reviews';
import homeBg from '../../assets/header-bg.png';
import './Home.scss';

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const elementId = location.hash.slice(1); 
      const element = document.getElementById(elementId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100); 
      }
    }
  }, [location]);

  return (
    <div className="home-page">
      <div className="home-hero" style={{ backgroundImage: `url(${homeBg})` }}>
        <Header />
        <Hero />
      </div>
      <section id="about">
        <About />
      </section>
      <section id="how-it-works">
        <HowItWorks />
      </section>
      <section id="reviews">
        <Reviews />
      </section>
    </div>
  );
};

export default Home;