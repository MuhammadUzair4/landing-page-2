import React from 'react';
import './hero.css';


const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Find & Search Your <span className="blue">Favourite</span> Doctor</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.</p>
        <div className="search-bar">
          <input type="text" placeholder="Doctor’s Name" />
          <input type="text" placeholder="Location" />
          <button className="search-btn">🔍</button>
        </div>
        <div className="stats">
          <div><h2>24/7</h2><p>Online Support</p></div>
          <div><h2>100+</h2><p>Doctors</p></div>
          <div><h2>1M+</h2><p>Active Patients</p></div>
        </div>
      </div>
      <div className="hero-image">
        <img src={`${process.env.PUBLIC_URL}/Capture.PNG`} alt="Doctor" />
      </div>
    </section>
  );
};

export default Hero;

