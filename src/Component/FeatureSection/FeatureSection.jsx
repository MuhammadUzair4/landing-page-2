import React from 'react';
import './FeatureSection.css';


const FeatureSection = () => {
  return (
    <section className="feature-section">
      <h2 className="section-title">Our Consulting Specialists</h2>

      <div className="specialists">
        <div className="card">
          <div className="icon">🦠</div>
          <h3>Covid-19 Test</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.</p>
        </div>
        <div className="card active">
          <div className="icon">🫁</div>
          <h3>Heart Lungs</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.</p>
        </div>
        <div className="card">
          <div className="icon">💊</div>
          <h3>Suppliment</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.</p>
        </div>
        <div className="card">
          <div className="icon">🧠</div>
          <h3>Mental Health</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.</p>
        </div>
      </div>

      <div className="why-choose-us">
        <img src={`${process.env.PUBLIC_URL}/Capture1.PNG`} alt="Why Choose Us" />
        <div className="choose-content">
          <h2>Why You Choose Us?</h2>
          <ul>
            <li>✔️ Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
            <li>✔️ Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
            <li>✔️ Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
            <li>✔️ Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
            <li>✔️ Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
            <li>✔️ Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
          </ul>
          <a href="/" className="learn-more">Learn More →</a>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
