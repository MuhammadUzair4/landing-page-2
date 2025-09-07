import React from 'react';
import { FaUserCircle } from 'react-icons/fa';
import './about.css';

const About = () => {
  return (
    <section className="about-section">
      <div className="about-left">
        <h2>
          What <span className="highlight">Our Member’s</span> <br /> Saying About Us
        </h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.</p>
        <div className="avatars">
          <FaUserCircle className="avatar-icon" />
          <FaUserCircle className="avatar-icon" />
          <FaUserCircle className="avatar-icon" />
          <FaUserCircle className="avatar-icon" />
          <FaUserCircle className="avatar-icon" />
          <span className="reviews">100+ Reviews</span>
        </div>
      </div>

      <div className="about-right">
        <div className="testimonial-card">
          <div className="testimonial-header">
            <div className="user-info">
              <img src={`${process.env.PUBLIC_URL}/Capture2.PNG`}   alt="Jane Cooper" className="user-avatar-large" />
              <div>
                <h4>Jane Cooper</h4>
                <span>12/4/17</span>
              </div>
            </div>
            <div className="stars">⭐⭐⭐⭐⭐</div>
          </div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus. Lorem ipsum dolor
            sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus. Lorem ipsum dolor sit amet.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
