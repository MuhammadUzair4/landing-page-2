import React from 'react';

import './App.css';
import Header from './Component/Header/Header';
import Hero from './Component/Hero/Hero';
import FeatureSection from './Component/FeatureSection/FeatureSection';
import About from './Component/About/About';
import Blog from './Component/Blog/Blog';
import CTA from './Component/CTA/CTA';
import Footer from './Component/Footer/Footer';

const App = () => {
  return (
    <div className="App">
  <Header/>
  <Hero/>
  <FeatureSection/>
  <About/>
  <Blog/>
  <CTA/>
  <Footer/>
    </div>
  );
};

export default App;
