import React from 'react';
import './CTA.css';

const CTA = () => {
  return (
    <section className="cta-section">
      <h3>Subscribe To Our Newsletter</h3>
      <div className="input-wrapper">
        <input type="email" placeholder="Enter your email" />
        <button>
          <span>→</span>
        </button>
      </div>
    </section>
  );
};

export default CTA;
